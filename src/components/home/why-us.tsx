'use client'

import { motion } from 'framer-motion'
import { Shield, Target, Lightbulb, Leaf } from 'lucide-react'
import { SectionHeading } from '@/components/ui/section-heading'

const values = [
  {
    icon: <Target size={28} />,
    title: 'Excellence',
    description:
      'We strive for excellence in everything we do, from the quality of our workmanship to the level of service we provide to our clients.',
  },
  {
    icon: <Shield size={28} />,
    title: 'Integrity',
    description:
      'We operate with the highest level of integrity, honesty, and transparency in all our dealings, and adhere to ethical business practices at all times.',
  },
  {
    icon: <Lightbulb size={28} />,
    title: 'Innovation',
    description:
      'We embrace innovation and new technologies to continuously improve our processes, operations, and services, and to stay at the forefront of the industry.',
  },
  {
    icon: <Leaf size={28} />,
    title: 'Sustainability',
    description:
      'We are committed to promoting sustainability in our construction practices by utilizing eco-friendly materials and technologies, and minimizing our impact on the environment.',
  },
]

export function WhyUs() {
  return (
    <section className="section-padding">
      <div className="section-container">
        <SectionHeading
          title="Why Work With Us?"
          subtitle="Our years of experience and expertise in the industry enable us to approach every project with a keen eye for detail and an unwavering commitment to efficiency. Furthermore, our track record speaks for itself, as we have successfully executed numerous challenging projects in the Southern Africa region."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="rounded-xl border border-neutral-200 bg-white p-6 text-center shadow-sm transition-all duration-300 hover:shadow-lg"
            >
              <div className="mx-auto mb-4 inline-flex rounded-full bg-secondary-50 p-3 text-secondary-500">
                {value.icon}
              </div>
              <h3 className="mb-3 text-lg font-semibold text-neutral-900">
                {value.title}
              </h3>
              <p className="text-sm leading-relaxed text-neutral-600">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
