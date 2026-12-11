import { timingSafeEqual } from 'node:crypto'
import { and, count, eq, sql } from 'drizzle-orm'
import { NextResponse } from 'next/server'
import { adminSetup, user } from '@/lib/db/schema'
import { db } from '@/lib/db'
import { auth } from '@/lib/auth'
import { isTrustedAppOrigin } from '@/lib/auth-origin'

const MAX_ATTEMPTS = 5
const ATTEMPT_WINDOW_MS = 15 * 60 * 1000
const BOOTSTRAP_LOCK_ID = 66281725

function matchesSecret(provided: string, expected: string) {
  const providedBuffer = Buffer.from(provided)
  const expectedBuffer = Buffer.from(expected)
  return (
    providedBuffer.length === expectedBuffer.length &&
    timingSafeEqual(providedBuffer, expectedBuffer)
  )
}

export async function POST(request: Request) {
  if (!(await isTrustedAppOrigin(request))) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  const session = await auth.api.getSession({ headers: request.headers })
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const expectedSecret = process.env.STORE_ADMIN_BOOTSTRAP_SECRET
  if (!expectedSecret || expectedSecret.length < 8) {
    return NextResponse.json({ error: 'Setup unavailable' }, { status: 503 })
  }

  let code: unknown
  try {
    const body: unknown = await request.json()
    code =
      typeof body === 'object' && body !== null && 'code' in body
        ? body.code
        : undefined
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }

  if (typeof code !== 'string' || code.length > 512) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }

  try {
    const result = await db.transaction(async (tx) => {
      await tx.execute(sql`select pg_advisory_xact_lock(${BOOTSTRAP_LOCK_ID}::bigint)`)
      await tx.insert(adminSetup).values({ id: 1 }).onConflictDoNothing()

      const [attemptState] = await tx
        .select()
        .from(adminSetup)
        .where(eq(adminSetup.id, 1))
        .for('update')
      const [adminCount] = await tx
        .select({ value: count() })
        .from(user)
        .where(eq(user.role, 'admin'))

      if (adminCount.value > 0) return 'already-configured' as const

      const now = new Date()
      if (attemptState.blockedUntil && attemptState.blockedUntil > now) {
        return 'rate-limited' as const
      }

      const windowExpired =
        now.getTime() - attemptState.windowStartedAt.getTime() >= ATTEMPT_WINDOW_MS
      const windowStartedAt = windowExpired
        ? now
        : attemptState.windowStartedAt
      const attemptCount = windowExpired ? 0 : attemptState.attemptCount

      if (!matchesSecret(code, expectedSecret)) {
        const nextAttemptCount = attemptCount + 1
        await tx
          .update(adminSetup)
          .set({
            attemptCount: nextAttemptCount,
            windowStartedAt,
            blockedUntil:
              nextAttemptCount >= MAX_ATTEMPTS
                ? new Date(now.getTime() + ATTEMPT_WINDOW_MS)
                : null,
          })
          .where(eq(adminSetup.id, 1))
        return nextAttemptCount >= MAX_ATTEMPTS
          ? ('rate-limited' as const)
          : ('invalid-code' as const)
      }

      const promoted = await tx
        .update(user)
        .set({ role: 'admin', updatedAt: now })
        .where(and(eq(user.id, session.user.id), eq(user.role, 'customer')))
        .returning({ id: user.id })

      if (promoted.length === 0) return 'already-configured' as const

      await tx
        .update(adminSetup)
        .set({ attemptCount: 0, windowStartedAt: now, blockedUntil: null })
        .where(eq(adminSetup.id, 1))
      return 'success' as const
    })

    if (result === 'success') return NextResponse.json({ ok: true })
    if (result === 'rate-limited') {
      return NextResponse.json(
        { error: 'محاولات كثيرة. حاولي مرة أخرى بعد قليل.' },
        { status: 429 },
      )
    }
    return NextResponse.json(
      { error: 'تعذر تفعيل المسؤول. تحققي من الرمز أو تواصلي مع المسؤول الحالي.' },
      { status: result === 'invalid-code' ? 401 : 409 },
    )
  } catch (error) {
    console.error('[admin-bootstrap] setup failed', error)
    return NextResponse.json(
      { error: 'تعذر تفعيل المسؤول. حاولي مرة أخرى.' },
      { status: 500 },
    )
  }
}
