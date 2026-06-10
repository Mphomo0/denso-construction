'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export function CTASection() {
  return (
    <section className="section-padding">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 px-8 py-16 text-center shadow-xl sm:px-16"
        >
          <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-secondary-500/10" />
          <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-secondary-500/10" />

          <div className="relative z-10">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Looking for a Construction Partner?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-neutral-200">
              Contact us today to schedule a consultation and learn more about
              how we can help you achieve your construction goals.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/contact">
                <Button size="lg" className="bg-white text-primary-500 hover:bg-neutral-100">
                  Contact Us
                </Button>
              </Link>
              <a href="tel:+27730047225">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white/30 text-white hover:bg-white/10"
                >
                  Call Now
                </Button>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
