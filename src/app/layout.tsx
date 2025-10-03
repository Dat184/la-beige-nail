import type { Metadata } from 'next'
import { Geist, Geist_Mono, Josefin_Sans } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin']
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin']
})

export const metadata: Metadata = {
  // metadataBase: new URL("https://your-domain.com"),
  title: { default: 'LaBeige Nail Lounge', template: '%s | LaBeige' },
  description: 'Nail gel, nail art, manicure/pedicure tại TP.HCM. Đặt lịch nhanh.',
  openGraph: { type: 'website', siteName: 'LaBeige Nail Lounge' },
  twitter: { card: 'summary_large_image' }
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='en'>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased `}>
        <Header />
        {children}
      </body>
    </html>
  )
}
