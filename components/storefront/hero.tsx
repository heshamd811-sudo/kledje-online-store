import Image from 'next/image'
import { ArrowLeft, Sparkles } from 'lucide-react'
import { primaryButtonClassName } from '@/lib/ui-classes'

export function Hero() {
  return (
    <section className="mx-auto w-full max-w-[1440px] px-3 pt-3 sm:px-5 md:px-8 md:pt-6">
      <div className="relative isolate min-h-[500px] overflow-hidden rounded-[2rem] bg-primary sm:min-h-[580px] md:min-h-[650px]">
        <Image
          src="/images/beauty-editorial-v2.png"
          alt="منتجات عناية بالبشرة بتصميم كليدج العصري"
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover object-center"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-l from-primary/95 via-primary/70 to-primary/5" />
        <div className="flex min-h-[500px] flex-col justify-center gap-8 px-6 py-12 text-primary-foreground sm:min-h-[580px] sm:px-12 md:min-h-[650px] md:px-20">
          <div className="flex w-fit items-center gap-2 rounded-full border border-primary-foreground/30 bg-primary-foreground/10 px-4 py-2 text-sm font-semibold backdrop-blur-sm">
            <Sparkles aria-hidden="true" className="size-4" />
            عناية مختارة بعناية
          </div>
          <div className="flex max-w-2xl flex-col gap-5">
            <p className="text-sm font-bold tracking-[0.22em]">KLEDJE BEAUTY</p>
            <h1 className="text-balance text-5xl leading-[1.16] font-black sm:text-6xl md:text-7xl">
              جمالكِ يبدأ<br />من عنايتكِ
            </h1>
            <p className="max-w-lg text-pretty text-base leading-relaxed text-primary-foreground/85 sm:text-lg">
              اكتشفي اختيارات يومية تمنح بشرتكِ الاهتمام الذي تستحقه، واطلبيها بسهولة حتى بابكِ.
            </p>
          </div>
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <a href="#products" className={`${primaryButtonClassName} group min-h-13 gap-3 rounded-full bg-background px-7 text-foreground hover:bg-background/90`}>
              تسوّقي المجموعة
              <ArrowLeft aria-hidden="true" className="transition-transform group-hover:-translate-x-1" />
            </a>
            <span className="text-sm font-semibold text-primary-foreground/85">الدفع عند الاستلام · بدون إنشاء حساب</span>
          </div>
        </div>
        <div className="absolute bottom-5 start-6 hidden rounded-full border border-primary-foreground/30 bg-primary-foreground/10 px-4 py-2 text-xs font-semibold text-primary-foreground backdrop-blur-sm sm:block md:bottom-8 md:start-8">
          عناية يومية، بإحساس مختلف
        </div>
      </div>
    </section>
  )
}
