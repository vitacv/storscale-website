import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import NewsletterPopup from './components/NewsletterPopup'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const viewport: Viewport = {
  width: 'device-width',
    initialScale: 1,
      viewportFit: 'cover',
      }

      export const metadata: Metadata = {
        title: 'StorScale | Storage Intelligence Platform',
          description: 'Market intelligence, customer intelligence, and pricing intelligence for self-storage operators.',
            keywords: ['self-storage', 'storage intelligence', 'pricing optimization', 'competitor monitoring', 'revenue intelligence'],
              authors: [{ name: 'StorScale', url: 'https://storscale.ai' }],
                creator: 'StorScale',
                  openGraph: {
                      type: 'website',
                          locale: 'en_US',
                              url: 'https://storscale.ai',
                                  title: 'StorScale | Storage Intelligence Platform',
                                      description: 'Market intelligence, customer intelligence, and pricing intelligence for self-storage operators.',
                                          siteName: 'StorScale',
                                            },
                                              twitter: {
                                                  card: 'summary_large_image',
                                                      title: 'StorScale | Storage Intelligence Platform',
                                                          description: 'Market intelligence, customer intelligence, and pricing intelligence for self-storage operators.',
                                                            },
                                                              robots: {
                                                                  index: true,
                                                                      follow: true,
                                                                        },
                                                                        }

                                                                        export default function RootLayout({
                                                                          children,
                                                                          }: {
                                                                            children: React.ReactNode
                                                                            }) {
                                                                              return (
                                                                                  <html lang="en" className="dark">
                                                                                        <body className={`${inter.className} bg-dark text-primary antialiased`}>
                                                                                                <Nav />
                                                                                                        <NewsletterPopup />
                                                                                                                {children}
                                                                                                                        <Footer />
                                                                                                                              </body>
                                                                                                                                  </html>
                                                                                                                                    )
                                                                                                                                    }