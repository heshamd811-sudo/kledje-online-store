import Link from 'next/link'

const footerLinkClassName =
  'inline-flex min-h-11 items-center text-sm font-semibold text-primary-foreground/80 transition-colors hover:text-primary-foreground'

export function StoreFooter() {
  return (
    <footer id="about" className="bg-foreground px-4 py-10 text-background md:py-14">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="flex max-w-md flex-col gap-3">
          <p className="text-3xl font-black tracking-tight">kledje<span className="text-primary">.</span></p>
          <p className="text-sm leading-relaxed text-background/75">
            عناية وجمال باختيارات أقرب إليكِ. تسوّقي بسهولة، وادفعي عند الاستلام.
          </p>
        </div>
        <nav aria-label="روابط المتجر" className="flex flex-wrap items-center gap-x-7 gap-y-2">
          <Link href="/#products" className={footerLinkClassName}>تسوّقي المنتجات</Link>
          <Link href="/#about" className={footerLinkClassName}>عن كليدج</Link>
          <Link href="/admin" className={footerLinkClassName}>دخول الإدارة</Link>
        </nav>
      </div>
      <div className="mx-auto mt-8 flex max-w-7xl flex-col gap-2 border-t border-background/20 pt-5 text-xs text-background/65 sm:flex-row sm:items-center sm:justify-between">
        <p>© كليدج {new Date().getFullYear()}</p>
        <p>الجمال مش مجرد مظهر</p>
      </div>
    </footer>
  )
}
