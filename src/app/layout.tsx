import React from 'react'
import './globals.css'
import type { Metadata } from 'next'
import Link from 'next/link'
import { Hanken_Grotesk } from 'next/font/google'
import ThemeToggle from '../components/ThemeToggle'

const hanken = Hanken_Grotesk({ subsets: ['latin'], display: 'swap' })

export const metadata: Metadata = {
  title: 'Farouk Samarraie - Technical Business & Data Analyst',
  description: 'Technical business and data analyst in Vancouver, BC with 6+ years across business analysis, advising, software and data. Requirements, process mapping, SQL, Power BI and Python.',
  keywords: ['Data Analyst', 'Business Analyst', 'Technical Business Analyst', 'Requirements Elicitation', 'Process Mapping', 'UAT', 'SQL', 'Power BI', 'Python', 'Vancouver'],
  authors: [{ name: 'Farouk Samarraie' }],
  creator: 'Farouk Samarraie',
  publisher: 'Farouk Samarraie',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://farouksamarraie.com',
    siteName: 'Farouk Samarraie',
    title: 'Farouk Samarraie - Technical Business & Data Analyst',
    description: 'Technical business and data analyst in Vancouver, BC with 6+ years across business analysis, advising, software and data. Requirements, process mapping, SQL, Power BI and Python.',
    images: [
      {
        url: 'https://farouksamarraie.com/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Farouk Samarraie - Technical Business & Data Analyst',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Farouk Samarraie - Technical Business & Data Analyst',
    description: 'Technical business and data analyst in Vancouver, BC with 6+ years across business analysis, advising, software and data. Requirements, process mapping, SQL, Power BI and Python.',
    images: ['https://farouksamarraie.com/og-image.png'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png',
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
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const theme = localStorage.getItem('theme');
                if (theme === 'dark') {
                  document.documentElement.classList.add('dark');
                } else {
                  document.documentElement.classList.remove('dark');
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className={`${hanken.className} bg-paper text-ink antialiased`}>
        <header className="border-b border-line bg-card">
          <nav aria-label="Main" className="wrap flex flex-wrap items-center justify-between gap-x-8 py-3.5">
            <Link href="/" className="inline-flex min-h-[44px] items-center text-lg font-semibold">Farouk Samarraie</Link>
            <div className="flex flex-wrap items-center gap-x-4 text-base md:gap-x-7">
              <Link href="/" className="nav-link">Home</Link>
              <Link href="/projects" className="nav-link">Projects</Link>
              <a href="https://blog.farouksamarraie.com" className="nav-link">Blog</a>
              <Link href="/contact" className="nav-link">Contact</Link>
              <ThemeToggle />
            </div>
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  )
}
