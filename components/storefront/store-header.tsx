'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCart } from './cart-provider'
import { primaryButtonClassName } from '@/lib/ui-classes'

export function StoreHeader() {
  const { itemCount, openCart } = useCart()

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-8">
        <Link href="/" className="flex items-center gap-2.5 rounded-md" aria-label="كليدج، الصفحة الرئيسية">
          <span className="grid size-10 place-items-center overflow-hidden rounded-full bg-logo-surface p-1">
            <Image src="/images/kledje-logo.jpeg" alt="" width={40} height={40} className="size-full object-contain" />
          </span>
          <span className="text-xl font-bold tracking-tight">kledje</span>
        </Link>

        <nav aria-label="التنقل الرئيسي" className="hidden items-center gap-8 text-sm font-medium md:flex">
          <Link href="/#products" className="min-h-11 inline-flex items-center transition-colors hover:text-primary">تسوّقي</Link>
          <Link href="/#about" className="min-h-11 inline-flex items-center transition-colors hover:text-primary">عن كليدج</Link>
        </nav>

        <button type="button" onClick={openCart} className={`${primaryButtonClassName} min-h-11 gap-2 rounded-full px-4`} aria-label={`عرض السلة، ${itemCount} منتجات`}>
          <span>السلة</span>
          <span className="grid min-w-6 place-items-center rounded-full bg-primary-foreground px-1.5 text-xs font-bold text-primary tabular-nums">{itemCount}</span>
        </button>
      </div>
    </header>
  )
}
