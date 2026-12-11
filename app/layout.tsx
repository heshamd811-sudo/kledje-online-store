import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Cairo } from 'next/font/google'
import './globals.css'

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  variable: '--font-cairo',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'كليدج | عناية وجمال بطريقتكِ',
  description:
    'اكتشفي منتجات العناية والجمال المختارة من كليدج. تسوّقي بسهولة كضيفة، والدفع عند الاستلام.',
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f6f8fc',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl" className="bg-background">
      <body className={`${cairo.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
