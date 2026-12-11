import Image from 'next/image'
import { primaryButtonClassName } from '@/lib/ui-classes'

export function Hero() {
  return (
    <section className="mx-auto flex w-full max-w-7xl flex-col gap-7 px-4 pt-5 md:px-8 md:pt-8">
      <h1 className="sr-only">كليدج: الجمال مش مجرد مظهر</h1>
      <div className="animate-fade-up overflow-hidden rounded-[2rem] bg-muted">
        <Image
          src="/images/kledje-cover.jpeg"
          alt="كليدج: الجمال مش مجرد مظهر، دي تجربة ذكية مستنياك تعيشيها"
          width={1242}
          height={380}
          priority
          sizes="(min-width: 1280px) 1216px, 100vw"
          className="h-auto w-full object-cover"
        />
      </div>
      <div className="flex flex-col gap-5 px-1 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex max-w-2xl flex-col gap-2">
          <p className="text-sm font-semibold tracking-wide text-primary">KLEDJE BEAUTY</p>
          <p className="text-pretty text-xl leading-relaxed font-semibold md:text-2xl">
            اختياراتكِ اليومية، بعناية
          </p>
          <p className="text-pretty text-sm leading-relaxed text-muted-foreground md:text-base">
            اكتشفي منتجات العناية والجمال من البراندات المختارة، وخلي روتينك أقرب للي بتحبيه.
          </p>
        </div>
        <a
          href="#products"
          className={`${primaryButtonClassName} min-h-12 shrink-0 rounded-full px-7`}
        >
          اكتشفي المنتجات
        </a>
      </div>
    </section>
  )
}
