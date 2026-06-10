'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Building2, HardHat, Tractor, Wrench, ArrowRight } from 'lucide-react'
import { services, serviceDetails } from '@/data/services'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

const iconMap: Record<string, React.ReactNode> = {
  Building2: <Building2 size={32} />,
  HardHat: <HardHat size={32} />,
  Tractor: <Tractor size={32} />,
  Wrench: <Wrench size={32} />,
}

export function ServicesContent() {
  return (
    <>
      <section className="relative pt-32 pb-16 bg-primary-900">
        <div className="section-container text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-secondary-400">
            Denso Construction
          </p>
          <h1 className="text-4xl font-bold text-white sm:text-5xl">
            Our Services
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-neutral-300">
            Our team of highly skilled professionals is committed to delivering
            exceptional service, quality workmanship, and customized solutions
            that meet your unique needs and requirements.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="section-container">
          <div className="grid gap-8 sm:grid-cols-2">
            {serviceDetails.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link href={`/services/${service.id}`} className="block group">
                  <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                    <div className="aspect-[16/9] overflow-hidden relative">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=800&q=80'
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-6">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="inline-flex rounded-lg bg-white/20 backdrop-blur-sm p-2 text-white">
                            {iconMap[services.find(s => s.id === service.id)?.icon || 'Building2']}
                          </div>
                          <h2 className="text-2xl font-bold text-white">
                            {service.title}
                          </h2>
                        </div>
                      </div>
                    </div>
                    <div className="p-6">
                      <p className="text-neutral-600 leading-relaxed mb-4">
                        {service.description}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {service.details.map((detail) => (
                          <span
                            key={detail.title}
                            className="inline-block rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-600"
                          >
                            {detail.title}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center gap-2 text-secondary-500 font-semibold group-hover:text-secondary-600 transition-colors">
                        View Details
                        <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-primary-500">
        <div className="section-container text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Ready to Start Your Project?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-neutral-200">
            Whether you are looking to build a new structure, renovate an
            existing one, or simply need plant hire or maintenance services, we
            are here to help.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/contact">
              <Button size="lg" className="bg-white text-primary-500 hover:bg-neutral-100">
                Contact Us Today
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
