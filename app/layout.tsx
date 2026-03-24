import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export const metadata: Metadata = {
  title: 'StorScale | Storage Intelligence Platform',
  description: 'Market intelligence, customer intelligence, and pricing intelligence for self-storage operators. Monitor competitors, optimize pricing, and drive revenue.',
  keywords: ['self-storage', 'storage intelligence', 'pricing optimization', 'competitor monitoring', 'revenue intelligence'],
  authors: [{ name: 'StorScale', url: 'https://storscale.ai' }],
  creator: 'StorScale',
  publisher: 'StorScale',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://storscale.ai',
    siteName: 'StorScale',
    title: 'StorScale | Storage Intelligence Platform',
    description: 'Market intelligence, customer intelligence, and pricing intelligence for self-storage operators.',
    images: [
      {
        url: 'https://storscale.ai/og-image.png',
        width: 1200,
        height: 630,
        alt: 'StorScale Storage Intelligence Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'StorScale | Storage Intelligence Platform',
    description: 'Market intelligence, customer intelligence, and pricing intelligence for self-storage operators.',
    images: ['https://storscale.ai/og-image.png'],
  },
  formatDetection: {
    email: false,
    telephone: false,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#0F1117" />
      </head>
      <body className={`${inter.className} bg-dark text-primary overflow-x-hidden`}>
        <Nav />
        <div className="min-h-screen">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  )
}
