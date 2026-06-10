'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Building2, HardHat, Tractor, Wrench } from 'lucide-react'
import { services } from '@/data/services'
import { SectionHeading } from '@/components/ui/section-heading'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const iconMap: Record<string, React.ReactNode> = {
  Building2: <Building2 size={32} />,
  HardHat: <HardHat size={32} />,
  Tractor: <Tractor size={32} />,
  Wrench: <Wrench size={32} />,
}

export function ServicesPreview() {
  return (
    <section className="section-padding bg-neutral-50">
      <div className="section-container">
        <SectionHeading
          title="Our Services"
          subtitle="Comprehensive construction solutions tailored to your needs"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card hover className="h-full flex flex-col">
                <div className="mb-4 inline-flex rounded-lg bg-primary-50 p-3 text-primary-500">
                  {iconMap[service.icon]}
                </div>
                <h3 className="mb-3 text-lg font-semibold text-neutral-900">
                  {service.title}
                </h3>
                <p className="mb-4 flex-1 text-sm leading-relaxed text-neutral-600">
                  {service.description}
                </p>
                <Link
                  href={`/services/${service.id}`}
                  className="mt-auto inline-flex items-center gap-1 text-sm font-medium text-secondary-500 hover:text-secondary-600 transition-colors"
                >
                  Learn More
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 text-center"
        >
          <Link href="/services">
            <Button variant="outline" size="lg">
              View All Services
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
