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
      <div className="flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-end sm:justify-between md:pt-12">
        <div className="flex flex-col gap-2.5">
          <p className="text-xs font-bold tracking-[0.18em] text-primary">عنايتكِ، على طريقتكِ</p>
          <h2 id="products-heading" className="text-balance text-3xl font-black tracking-tight md:text-5xl">اكتشفي اختيارات كليدج</h2>
          <p className="max-w-xl text-pretty leading-relaxed text-muted-foreground">منتجات مختارة لتضيف لمسة عناية إلى روتينكِ اليومي.</p>
        </div>
        {products.length > 0 && <p className="text-sm font-semibold text-muted-foreground">{products.length} منتجات</p>}
      </div>

      {products.length === 0 ? (
        <div className="flex min-h-72 flex-col items-center justify-center gap-4 rounded-[2rem] border border-border bg-card px-6 py-14 text-center">
          <span className="grid size-14 place-items-center rounded-full bg-accent text-primary" aria-hidden="true">
            <span className="text-2xl">k</span>
          </span>
          <div className="flex max-w-lg flex-col gap-2">
            <h3 className="text-xl font-black sm:text-2xl">نحضّر لكِ تجربة عناية أجمل</h3>
            <p className="text-pretty leading-relaxed text-muted-foreground">
              نعمل على تجهيز مجموعة كليدج. ستظهر المنتجات هنا فور توفرها.
            </p>
          </div>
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
