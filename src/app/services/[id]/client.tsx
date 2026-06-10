'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Building2, HardHat, Tractor, Wrench, ArrowLeft, CheckCircle, Phone } from 'lucide-react'
import { Service } from '@/lib/types'
import { ServiceDetail } from '@/data/services'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

const iconMap: Record<string, React.ReactNode> = {
  Building2: <Building2 size={24} />,
  HardHat: <HardHat size={24} />,
  Tractor: <Tractor size={24} />,
  Wrench: <Wrench size={24} />,
}

interface Props {
  service: ServiceDetail
  relatedServices: Service[]
}

export function ServiceDetailClient({ service, relatedServices }: Props) {
  return (
    <>
      <section className="relative pt-32 pb-16 bg-primary-900">
        <div className="section-container">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-white transition-colors mb-6"
          >
            <ArrowLeft size={16} />
            Back to Services
          </Link>
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-secondary-400">
            Denso Construction
          </p>
          <h1 className="text-4xl font-bold text-white sm:text-5xl">
            {service.title}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-neutral-300">
            {service.description}
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="section-container">
          <div className="grid items-start gap-12 lg:grid-cols-5">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-3"
            >
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                What We Offer
              </h2>
              <div className="space-y-4">
                {service.details.map((detail) => (
                  <motion.div
                    key={detail.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                  >
                    <Card hover className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary-100 text-secondary-500">
                          <CheckCircle size={18} />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-neutral-900">
                            {detail.title}
                          </h3>
                          <p className="mt-2 text-neutral-600 leading-relaxed">
                            {detail.text}
                          </p>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-2"
            >
              <div className="sticky top-28">
                <div className="aspect-[4/3] overflow-hidden rounded-2xl mb-6">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=800&q=80'
                    }}
                  />
                </div>

                <Card className="p-6 bg-primary-50 border-primary-100">
                  <h3 className="text-lg font-bold text-neutral-900 mb-3">
                    Ready to Get Started?
                  </h3>
                  <p className="text-sm text-neutral-600 mb-4">
                    Contact us today for a free consultation and quote for your {service.title.toLowerCase()} project.
                  </p>
                  <div className="space-y-3">
                    <Link href="/contact">
                      <Button className="w-full">
                        Request a Quote
                      </Button>
                    </Link>
                    <a href="tel:+27730047225">
                      <Button variant="outline" className="w-full">
                        <Phone size={16} className="mr-2" />
                        Call Us Now
                      </Button>
                    </a>
                  </div>
                </Card>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-neutral-50">
        <div className="section-container">
          <h2 className="text-2xl font-bold text-neutral-900 mb-8 text-center">
            Other Services
          </h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {relatedServices.map((related, index) => (
              <motion.div
                key={related.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Link href={`/services/${related.id}`} className="block">
                  <Card hover className="p-6 h-full text-center">
                    <div className="mx-auto mb-4 inline-flex rounded-lg bg-primary-50 p-3 text-primary-500">
                      {iconMap[related.icon]}
                    </div>
                    <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                      {related.title}
                    </h3>
                    <p className="text-sm text-neutral-600 line-clamp-2">
                      {related.description}
                    </p>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-primary-500">
        <div className="section-container text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Need Help With Your Project?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-neutral-200">
            Our team of experts is ready to help you with any construction needs.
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
