import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { AnimatePresence } from 'framer-motion'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'CowFarm - Premium Livestock Marketplace',
  description: 'Buy Healthy, Verified, Vet-Checked Cows with Secure Chapa Payments. Ethiopia\'s trusted cattle trading platform.',
  keywords: 'cows, livestock, cattle, ethiopia, farming, veterinary, chapa payments',
  authors: [{ name: 'CowFarm Team' }],
  viewport: 'width=device-width, initial-scale=1',
  robots: 'index, follow',
  openGraph: {
    title: 'CowFarm - Premium Livestock Marketplace',
    description: 'Buy Healthy, Verified, Vet-Checked Cows with Secure Chapa Payments',
    type: 'website',
    locale: 'en_US',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>
        <AnimatePresence mode="wait" initial={false}>
          {children}
        </AnimatePresence>
      </body>
    </html>
  )
}
