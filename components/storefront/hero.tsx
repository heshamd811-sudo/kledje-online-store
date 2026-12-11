import Image from 'next/image'
import { ArrowLeft, Sparkles } from 'lucide-react'
import { primaryButtonClassName } from '@/lib/ui-classes'

export function Hero() {
  return (
    <section className="mx-auto grid w-full max-w-7xl animate-fade-up gap-8 px-4 pt-7 md:grid-cols-[0.92fr_1.08fr] md:items-center md:gap-14 md:px-8 md:pt-12">
      <div className="flex flex-col items-start gap-5 py-2 md:gap-7 md:py-8">
        <span className="inline-flex items-center gap-2 text-sm font-bold text-primary">
          <Sparkles aria-hidden="true" className="size-4" />
          KLEDJE BEAUTY / عناية يومية
        </span>
        <h1 className="max-w-xl text-pretty text-5xl leading-[1.2] font-black tracking-tight sm:text-6xl md:text-7xl">
          بشرتكِ، <span className="text-primary">بأفضل</span> حال.
        </h1>
        <p className="max-w-lg text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
          اكتشفي أساسيات العناية والجمال اللي تناسبكِ. اختيارات مميزة، وتجربة تسوق على مزاجك.
        </p>
        <div className="flex flex-wrap items-center gap-4 pt-1">
          <a href="#products" className={`${primaryButtonClassName} group min-h-12 gap-3 rounded-xl px-6`}>
            اكتشفي المنتجات
            <ArrowLeft aria-hidden="true" className="transition-transform group-hover:-translate-x-1" />
          </a>
          <span className="text-sm font-medium text-muted-foreground">جمال يبدأ من روتينك</span>
        </div>
      </div>
      <div className="relative min-h-72 overflow-hidden rounded-2xl bg-muted sm:min-h-[25rem] md:min-h-[34rem]">
        <Image
          src="/images/beauty-editorial-v2.png"
          alt="مجموعة مستحضرات عناية بالبشرة على منصات زرقاء عصرية"
          fill
          priority
          sizes="(min-width: 768px) 55vw, 100vw"
          className="object-cover"
        />
        <span className="absolute bottom-4 start-4 rounded-lg bg-background px-3 py-2 text-xs font-semibold text-foreground">
          YOUR DAILY RESET
        </span>
      </div>
    </section>
  )
}
