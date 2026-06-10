import type { Metadata } from 'next'
import { AboutContent } from './about-content'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about Denso Construction - our founder Mashosho Mackson Dumazi, our vision, and our core values of excellence, integrity, innovation, and sustainability.',
}

export default function AboutPage() {
  return <AboutContent />
}
