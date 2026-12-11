import { Hero } from '@/components/storefront/hero'
import { ProductGrid } from '@/components/storefront/product-grid'
import { ValueStrip } from '@/components/storefront/value-strip'
import { StoreShell } from '@/components/storefront/store-shell'
import { getActiveProducts } from '@/lib/queries'

export const dynamic = 'force-dynamic'

export default async function StorePage() {
  const products = await getActiveProducts()

  return (
    <StoreShell>
      <Hero />
      <ValueStrip />
      <ProductGrid products={products} />
    </StoreShell>
  )
}
