import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Jost, DM_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _jost = Jost({ subsets: ['latin'], variable: '--font-jost' })
const _cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-cormorant',
})
const _dmMono = DM_Mono({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-dm-mono',
})

export const metadata: Metadata = {
  title: 'Premier Dental of Nashville | Dr. Thomas Williams, DDS',
  description:
    'Nashville\'s premier destination for exceptional dental care. Cosmetic dentistry, Invisalign, implants, and more — where artistry meets science, led by Dr. Thomas Williams.',
  openGraph: {
    title: 'Premier Dental of Nashville | Dr. Thomas Williams, DDS',
    description:
      'Nashville\'s premier destination for exceptional dental care — where artistry meets science.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Premier Dental of Nashville',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Premier Dental of Nashville | Dr. Thomas Williams, DDS',
    description:
      'Nashville\'s premier destination for exceptional dental care — where artistry meets science.',
  },
}

export const viewport: Viewport = {
  themeColor: '#0A0A0F',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={`${_jost.variable} ${_cormorant.variable} ${_dmMono.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
