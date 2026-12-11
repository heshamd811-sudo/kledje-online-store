import Image from 'next/image'
import { ArrowLeft } from 'lucide-react'
import { primaryButtonClassName } from '@/lib/ui-classes'

export function Hero() {
  return (
    <section className="mx-auto grid w-full max-w-7xl animate-fade-up gap-7 px-4 pt-5 md:grid-cols-[0.9fr_1.1fr] md:items-center md:gap-12 md:px-8 md:pt-10">
      <div className="flex flex-col items-start gap-5 py-3 md:gap-7 md:py-12">
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold text-primary">
          KLEDJE BEAUTY <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
          اختيارات عناية مختارة
        </span>
        <h1 className="max-w-xl text-pretty text-4xl leading-[1.28] font-bold tracking-tight sm:text-5xl md:text-6xl">
          روتينكِ الجميل، <span className="text-primary">يبدأ من هنا.</span>
        </h1>
        <p className="max-w-lg text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
          اكتشفي منتجات العناية والجمال اللي تستاهل مكانًا في يومك. اختيارات مميزة، وتجربة تسوق أسهل.
        </p>
        <a href="#products" className={`${primaryButtonClassName} group min-h-12 gap-3 rounded-full px-6`}>
          تسوّقي الآن
          <ArrowLeft aria-hidden="true" className="transition-transform group-hover:-translate-x-1" />
        </a>
        <p className="text-sm text-muted-foreground">جمال بطريقتك، كل يوم.</p>
      </div>
      <div className="relative min-h-72 overflow-hidden rounded-[2rem] bg-muted sm:min-h-[25rem] md:min-h-[33rem]">
        <Image
          src="/images/beauty-editorial.png"
          alt="مجموعة من مستحضرات العناية بالبشرة بتنسيق أنيق"
          fill
          priority
          sizes="(min-width: 768px) 55vw, 100vw"
          className="object-cover"
        />
        <span className="absolute bottom-4 end-4 rounded-full border border-background/70 bg-background/85 px-4 py-2 text-xs font-medium text-foreground backdrop-blur-sm">
          لحظات صغيرة، عناية أكبر
        </span>
      </div>
    </section>
  )
}
