'use client'

import { useMemo, useState } from 'react'
import { ProductCard } from './product-card'
import type { StorefrontProduct } from './cart-provider'
import { secondaryButtonClassName } from '@/lib/ui-classes'

const ALL_CATEGORIES = 'all'

export function ProductGrid({ products }: { products: StorefrontProduct[] }) {
  const [activeCategory, setActiveCategory] = useState(ALL_CATEGORIES)
  const categories = useMemo(
    () => [...new Set(products.map((product) => product.category))],
    [products],
  )
  const visibleProducts =
    activeCategory === ALL_CATEGORIES
      ? products
      : products.filter((product) => product.category === activeCategory)

  return (
    <section id="products" aria-labelledby="products-heading" className="mx-auto flex w-full max-w-7xl scroll-mt-24 flex-col gap-7 px-4 md:px-8 md:gap-9">
      <div className="flex flex-col gap-3 border-t border-border pt-7 sm:flex-row sm:items-end sm:justify-between md:pt-10">
        <div className="flex flex-col gap-2">
          <p className="text-xs font-bold tracking-[0.18em] text-primary">اختاري روتينك</p>
          <h2 id="products-heading" className="text-3xl font-bold tracking-tight md:text-4xl">منتجات نحبّها لكِ</h2>
          <p className="text-sm text-muted-foreground">تفاصيل صغيرة تصنع فرقًا كبيرًا في عنايتك.</p>
        </div>
        {products.length > 0 && <p className="text-sm text-muted-foreground">{products.length} منتجات</p>}
      </div>

      {products.length === 0 ? (
        <div className="flex min-h-56 flex-col items-center justify-center gap-3 rounded-3xl border border-border bg-muted/60 px-6 py-12 text-center">
          <span className="text-xs font-bold tracking-[0.18em] text-primary">قريبًا في كليدج</span>
          <h3 className="text-xl font-bold">نحضّر لكِ اختيارات جميلة</h3>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            مجموعة منتجات العناية والجمال قيد التجهيز. عودي قريبًا لاكتشاف جديدنا.
          </p>
        </div>
      ) : (
        <>
          <div role="group" aria-label="تصفية حسب الفئة" className="flex gap-2 overflow-x-auto pb-1">
            {[ALL_CATEGORIES, ...categories].map((category) => {
              const isActive = category === activeCategory
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={isActive
                    ? 'min-h-11 shrink-0 rounded-full bg-primary px-5 text-sm font-bold text-primary-foreground'
                    : `${secondaryButtonClassName} min-h-11 shrink-0 rounded-full px-5 text-sm`}
                >
                  {category === ALL_CATEGORIES ? 'كل المنتجات' : category}
                </button>
              )
            })}
          </div>
          <ul className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
            {visibleProducts.map((product, index) => (
              <li key={product.id} className="animate-fade-up" style={{ animationDelay: `${Math.min(index, 7) * 70}ms` }}>
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  )
}
