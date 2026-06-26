import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from '@/components/Providers'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'Statistical Rethinking Interactive',
    template: '%s | Statistical Rethinking Interactive',
  },
  description:
    'An interactive educational web app based on Statistical Rethinking by Richard McElreath. Read theory, visualize mathematical formulas, and run R code directly in your browser.',
  keywords: [
    'Statistical Rethinking',
    'Bayesian statistics',
    'Richard McElreath',
    'R programming',
    'WebR',
    'Bayesian inference',
    'MCMC',
    'statistical modeling',
    'interactive learning',
  ],
  authors: [{ name: 'Richard McElreath', url: 'https://xcelab.net/rm/' }],
  creator: 'Statistical Rethinking Interactive',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    alternateLocale: 'es_ES',
    title: 'Statistical Rethinking Interactive',
    description:
      'Read theory, visualize mathematical formulas, and run R code directly in your browser.',
    siteName: 'Statistical Rethinking Interactive',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Statistical Rethinking Interactive',
    description:
      'An interactive educational web app based on Statistical Rethinking by Richard McElreath.',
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
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
