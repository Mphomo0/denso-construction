'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Phone, Mail, MapPin, ArrowUp } from 'lucide-react'

export function Footer() {
  const pathname = usePathname()
  const isDashboard = pathname.startsWith('/dashboard')

  if (isDashboard) return null

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-primary-900 text-white">
      <div className="section-container py-16">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="mb-4 text-lg font-bold">DENSO CONSTRUCTION</h3>
            <p className="text-sm leading-relaxed text-neutral-300">
              Your trusted partner for structural, civil, plant hire, and
              maintenance construction services in Southern Africa.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-secondary-400">
              Our Services
            </h4>
            <ul className="space-y-2">
              {[
                { href: '/services/structural', label: 'Structural Engineering' },
                { href: '/services/civil', label: 'Civil Engineering' },
                { href: '/services/plant-hire', label: 'Plant Hire' },
                { href: '/services/maintenance', label: 'Maintenance' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-neutral-300 transition-colors hover:text-secondary-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-secondary-400">
              Links
            </h4>
            <ul className="space-y-2">
              {[
                { href: '/about', label: 'About Us' },
                { href: '/projects', label: 'Project Gallery' },
                { href: '/contact', label: 'Contact Us' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-neutral-300 transition-colors hover:text-secondary-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-secondary-400">
              Legal
            </h4>
            <ul className="space-y-2">
              {[
                { href: '#', label: 'Privacy Policy' },
                { href: '#', label: 'Terms and Conditions' },
                { href: 'https://sacoronavirus.co.za/', label: 'Covid-19 Regulations' },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-neutral-300 transition-colors hover:text-secondary-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-secondary-400">
              Get In Touch
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+27730047225"
                  className="flex items-center gap-2 text-sm text-neutral-300 transition-colors hover:text-secondary-400"
                >
                  <Phone size={14} />
                  +27 73 004 7225
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@densoconstruction.co.za"
                  className="flex items-center gap-2 text-sm text-neutral-300 transition-colors hover:text-secondary-400"
                >
                  <Mail size={14} />
                  info@densoconstruction.co.za
                </a>
              </li>
              <li>
                <a
                  href="https://goo.gl/maps/HL1E4oeeWVVgF53f8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 text-sm text-neutral-300 transition-colors hover:text-secondary-400"
                >
                  <MapPin size={14} className="mt-0.5 shrink-0" />
                  107 Mphudufufu, Atteridgeville, Pretoria, 0006
                </a>
              </li>
              <li className="pt-2">
                <p className="text-xs text-neutral-400">
                  Office Hours: Mon-Fri 08:00am - 05:00pm
                </p>
              </li>
            </ul>
            <div className="mt-4 flex gap-3">
              <a
                href="https://www.facebook.com/profile.php?id=100089679951600"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-white/10 p-2 transition-colors hover:bg-secondary-500"
              >
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/company/denso-construction/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-white/10 p-2 transition-colors hover:bg-secondary-500"
              >
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="section-container flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
          <p className="text-xs text-neutral-400">
            &copy; {new Date().getFullYear()} Denso Construction. All rights
            reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1 text-xs text-neutral-400 transition-colors hover:text-secondary-400"
          >
            Back To Top <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  )
}
