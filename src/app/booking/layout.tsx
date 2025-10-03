import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import '../globals.css'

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
  title: { default: 'LaBeige Nail Lounge Booking', template: '%s | LaBeige' },
  description: 'Booking page for LaBeige Nail Lounge. Schedule your nail gel, nail art',
  openGraph: { type: 'website', siteName: 'LaBeige Nail Lounge' },
  twitter: { card: 'summary_large_image' }
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return <>{children}</>
}
