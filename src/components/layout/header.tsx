'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navLinks } from '@/data/navigation'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const isDashboard = pathname.startsWith('/dashboard')

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  if (isDashboard) return null

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        scrolled
          ? 'bg-white/90 backdrop-blur-xl shadow-lg shadow-black/5'
          : 'bg-transparent'
      )}
    >
      <div className="section-container">
        <div className="flex h-16 items-center justify-between lg:h-20">
          <Link href="/" className="flex items-center gap-3 group">
            <img
              src="https://www.densoconstruction.co.za/wp-content/uploads/2023/03/IMG-20221020-WA0031-removebg-preview.png"
              alt="Denso Construction"
              className="h-10 w-auto lg:h-12 transition-transform duration-300 group-hover:scale-105"
            />
            <div className="hidden sm:block">
              <span className={cn(
                'text-lg font-bold transition-colors duration-300',
                scrolled ? 'text-primary-500' : 'text-white'
              )}>DENSO</span>
              <span className={cn(
                'text-lg font-light ml-1 transition-colors duration-300',
                scrolled ? 'text-neutral-500' : 'text-white/70'
              )}>CONSTRUCTION</span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'relative px-4 py-2 text-sm font-medium rounded-lg transition-colors',
                  scrolled
                    ? 'text-neutral-700 hover:text-secondary-500 hover:bg-secondary-50/50'
                    : 'text-white/90 hover:text-white hover:bg-white/10',
                  pathname === link.href && (
                    scrolled
                      ? 'text-secondary-500 bg-secondary-50/50'
                      : 'text-white bg-white/15'
                  )
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="ml-4">
              <Link href="/contact">
                <Button
                  size="sm"
                  variant={scrolled ? 'primary' : 'outline'}
                  className={cn(
                    !scrolled && 'border-white text-white hover:bg-white hover:text-primary-500'
                  )}
                >
                  Get a Quote
                </Button>
              </Link>
            </div>
          </nav>

          <button
            className={cn(
              'lg:hidden rounded-lg p-2 transition-colors',
              scrolled ? 'text-neutral-700 hover:bg-neutral-100' : 'text-white hover:bg-white/10'
            )}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-neutral-200/80 bg-white/95 backdrop-blur-xl lg:hidden overflow-hidden"
          >
            <nav className="section-container py-4 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    'block rounded-lg px-4 py-3 text-sm font-medium transition-colors',
                    pathname === link.href
                      ? 'bg-secondary-50 text-secondary-500'
                      : 'text-neutral-700 hover:bg-neutral-50'
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-3">
                <Link href="/contact" onClick={() => setIsOpen(false)}>
                  <Button className="w-full">Get a Quote</Button>
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
