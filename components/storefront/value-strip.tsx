'use client'

import { BadgeCheck, PackageCheck, ShieldCheck } from 'lucide-react'

const benefits = [
  { icon: PackageCheck, title: 'توصيل لبابكِ', detail: 'تسوّقي براحة من مكانكِ' },
  { icon: BadgeCheck, title: 'اختيارات موثوقة', detail: 'منتجات نختارها بعناية' },
  { icon: ShieldCheck, title: 'الدفع عند الاستلام', detail: 'ادفعي بعد وصول طلبكِ' },
]

export function ValueStrip() {
  return (
    <section aria-label="مزايا التسوق في كليدج" className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-3 px-4 sm:grid-cols-3 md:px-8">
      {benefits.map(({ icon: Icon, title, detail }) => (
        <div key={title} className="flex items-center gap-4 rounded-2xl border border-border bg-card px-5 py-5 sm:px-4 md:px-6">
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-accent text-primary">
            <Icon aria-hidden="true" className="size-5" />
          </span>
          <span className="flex flex-col gap-1">
            <span className="font-bold">{title}</span>
            <span className="text-sm text-muted-foreground">{detail}</span>
          </span>
        </div>
      ))}
    </section>
  )
}
