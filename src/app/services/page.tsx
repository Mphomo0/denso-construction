import type { Metadata } from 'next'
import { ServicesContent } from './services-content'

export const metadata: Metadata = {
  title: 'Our Services',
  description:
    'Explore Denso Construction&apos;s comprehensive services including structural construction, civil construction, plant hire, and maintenance services.',
}

export default function ServicesPage() {
  return <ServicesContent />
}
