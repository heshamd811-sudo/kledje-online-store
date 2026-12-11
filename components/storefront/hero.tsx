import Image from 'next/image'
import { ArrowLeft } from 'lucide-react'
import { primaryButtonClassName } from '@/lib/ui-classes'

export function Hero() {
  return (
    <section className="mx-auto flex w-full max-w-7xl animate-fade-up flex-col gap-6 px-4 pt-6 md:gap-8 md:px-8 md:pt-10">
      <div className="relative aspect-[1242/380] w-full overflow-hidden rounded-2xl border border-border bg-card p-1.5">
        <Image
          src="/images/kledje-cover-uploaded.jpeg"
          alt="غلاف كليدج الأزرق بشعار KLEDJE وعبارة الجمال مش مجرد مظهر، دي تجربة ذكية مستنياكي تعيشيها"
          fill
          priority
          sizes="(min-width: 1280px) 1216px, calc(100vw - 2rem)"
          className="rounded-xl object-cover"
        />
      </div>

      <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex max-w-2xl flex-col gap-3">
          <p className="text-sm font-bold text-primary">KLEDJE BEAUTY / عناية يومية</p>
          <h1 className="text-balance text-4xl leading-tight font-black tracking-tight sm:text-5xl">
            جمالكِ، بطريقتكِ
          </h1>
          <p className="max-w-xl text-pretty leading-relaxed text-muted-foreground">
            اختاري منتجات العناية والجمال المناسبة ليومكِ واطلبيها كضيفة، دون إنشاء حساب.
          </p>
        </div>
        <div className="flex flex-col items-start gap-3 sm:items-end">
          <a
            href="#products"
            className={`${primaryButtonClassName} group min-h-12 gap-3 rounded-xl px-6`}
          >
            اكتشفي المنتجات
            <ArrowLeft
              aria-hidden="true"
              className="transition-transform group-hover:-translate-x-1"
            />
          </a>
          <span className="text-sm font-medium text-muted-foreground">
            الدفع عند الاستلام فقط
          </span>
        </div>
      </div>
    </section>
  )
}
