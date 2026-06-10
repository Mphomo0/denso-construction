import type { Metadata } from 'next'
import { ContactContent } from './contact-content'

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Get in touch with Denso Construction. Call us at +27 73 004 7225 or email info@densoconstruction.co.za. Located in Atteridgeville, Pretoria.',
}

export default function ContactPage() {
  return <ContactContent />
}
