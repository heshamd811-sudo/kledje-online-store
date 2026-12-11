'use client'

import { useRouter } from 'next/navigation'
import { useState, type FormEvent } from 'react'
import { authClient } from '@/lib/auth-client'
import {
  errorClassName,
  fieldClassName,
  labelClassName,
  primaryButtonClassName,
} from '@/lib/ui-classes'

type AuthFormProps = {
  mode: 'sign-in' | 'sign-up' | 'bootstrap'
}

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const [isPending, setIsPending] = useState(false)
  const [needsBootstrap, setNeedsBootstrap] = useState(false)
  const isSignUp = mode === 'sign-up'
  const isBootstrap = mode === 'bootstrap' || needsBootstrap

  async function activateAdmin(code: string) {
    const response = await fetch('/api/admin/bootstrap', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ code }),
    })
    if (!response.ok) throw new Error('تعذر تفعيل المسؤول')
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const email = String(form.get('email') ?? '').trim()
    const password = String(form.get('password') ?? '')
    const name = String(form.get('name') ?? '').trim()
    const bootstrapCode = String(form.get('bootstrapCode') ?? '')

    setIsPending(true)
    setError(null)
    try {
      if (isBootstrap) {
        await activateAdmin(bootstrapCode)
        router.push('/admin')
        router.refresh()
        return
      }

      if (isSignUp) {
        const result = await authClient.signUp.email({ email, password, name })
        if (result.error) {
          setError('تعذر إنشاء الحساب. تأكدي من البيانات وحاولي مرة أخرى')
          return
        }

        try {
          await activateAdmin(bootstrapCode)
        } catch {
          setNeedsBootstrap(true)
          setError('تم إنشاء الحساب. أدخلي رمز الإعداد الصحيح لتفعيل صلاحيات المسؤول.')
          return
        }
      } else {
        const result = await authClient.signIn.email({ email, password })
        if (result.error) {
          setError('البريد أو كلمة المرور غير صحيحة')
          return
        }
      }

      router.push('/admin')
      router.refresh()
    } catch {
      setError('تعذر الاتصال، حاولي مرة أخرى')
    } finally {
      setIsPending(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      {isSignUp && !isBootstrap && (
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className={labelClassName}>
            الاسم
          </label>
          <input
            id="name"
            name="name"
            required
            autoComplete="name"
            className={fieldClassName}
          />
        </div>
      )}

      {!isBootstrap && (
        <>
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className={labelClassName}>
              البريد الإلكتروني
            </label>
            <input
              id="email"
              name="email"
              type="email"
              inputMode="email"
              required
              autoComplete="email"
              dir="ltr"
              className={fieldClassName}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="password" className={labelClassName}>
              كلمة المرور
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              minLength={8}
              autoComplete={isSignUp ? 'new-password' : 'current-password'}
              dir="ltr"
              className={fieldClassName}
            />
            {isSignUp && (
              <p className="text-sm text-muted-foreground">لازم تكون 8 حروف على الأقل</p>
            )}
          </div>
        </>
      )}

      {(isSignUp || isBootstrap) && (
        <div className="flex flex-col gap-2">
          <label htmlFor="bootstrapCode" className={labelClassName}>
            رمز إعداد أول مسؤول
          </label>
          <input
            id="bootstrapCode"
            name="bootstrapCode"
            type="password"
            required
            autoComplete="off"
            dir="ltr"
            className={fieldClassName}
          />
          <p className="text-sm text-muted-foreground">
            الرمز محفوظ في إعدادات المشروع ولا يُرسل إلا لخادم المتجر.
          </p>
        </div>
      )}

      {error && (
        <p role="alert" className={errorClassName}>
          {error}
        </p>
      )}

      <button type="submit" disabled={isPending} className={`${primaryButtonClassName} w-full`}>
        {isPending
          ? 'لحظة...'
          : isBootstrap
            ? 'تفعيل حساب المسؤول'
            : isSignUp
              ? 'إنشاء حساب'
              : 'تسجيل الدخول'}
      </button>
    </form>
  )
}
