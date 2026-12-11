'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ShoppingBag } from 'lucide-react'
import { useCart } from './cart-provider'
import { primaryButtonClassName } from '@/lib/ui-classes'

export function StoreHeader() {
  const { itemCount, openCart } = useCart()

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-3 sm:px-6 md:px-8">
        <Link href="/" className="flex items-center gap-2.5 rounded-md" aria-label="كليدج، الصفحة الرئيسية">
          <span className="grid size-10 place-items-center overflow-hidden rounded-full bg-logo-surface p-1">
            <Image src="/images/kledje-logo.jpeg" alt="" width={40} height={40} className="size-full object-contain" />
          </span>
          <span className="text-xl font-black tracking-tight">kledje<span className="text-primary">.</span></span>
        </Link>

        <nav aria-label="التنقل الرئيسي" className="flex items-center gap-3 text-sm font-semibold sm:gap-6">
          <Link href="/#products" className="inline-flex min-h-11 items-center transition-colors hover:text-primary">المنتجات</Link>
          <Link href="/#about" className="hidden min-h-11 items-center transition-colors hover:text-primary sm:inline-flex">عن كليدج</Link>
        </nav>

        <button type="button" onClick={openCart} className={`${primaryButtonClassName} min-h-11 gap-2 rounded-full px-3.5 sm:px-5`} aria-label={`عرض السلة، ${itemCount} منتجات`}>
          <ShoppingBag aria-hidden="true" className="size-4" />
          <span>السلة</span>
          <span className="grid min-w-6 place-items-center rounded-full bg-primary-foreground px-1.5 text-xs font-bold text-primary tabular-nums">{itemCount}</span>
        </button>
      </div>
    </header>
  )
}
