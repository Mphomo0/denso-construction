import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: {
    default: 'Denso Construction | Structural | Civil | Plant Hire | Maintenance',
    template: '%s | Denso Construction',
  },
  description:
    'Your trusted partner for construction services in Southern Africa. Specializing in structural engineering, civil engineering, plant hire, and maintenance services.',
  keywords: [
    'construction',
    'structural engineering',
    'civil engineering',
    'plant hire',
    'maintenance',
    'Denso Construction',
    'Pretoria',
    'South Africa',
  ],
  openGraph: {
    title: 'Denso Construction - Building Your Vision, Creating Your Future',
    description:
      'Your trusted partner for construction services in Southern Africa.',
    type: 'website',
    locale: 'en_ZA',
    siteName: 'Denso Construction',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
