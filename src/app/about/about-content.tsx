'use client'

import { motion } from 'framer-motion'
import { Shield, Target, Lightbulb, Leaf, Phone } from 'lucide-react'
import { team } from '@/data/team'
import { SectionHeading } from '@/components/ui/section-heading'


const values = [
  {
    icon: <Target size={24} />,
    title: 'Excellence',
    description:
      'We strive for excellence in everything we do, from the quality of our workmanship to the level of service we provide to our clients.',
  },
  {
    icon: <Shield size={24} />,
    title: 'Integrity',
    description:
      'We operate with the highest level of integrity, honesty, and transparency in all our dealings, and adhere to ethical business practices at all times.',
  },
  {
    icon: <Lightbulb size={24} />,
    title: 'Innovation',
    description:
      'We embrace innovation and new technologies to continuously improve our processes, operations, and services, and to stay at the forefront of the industry.',
  },
  {
    icon: <Leaf size={24} />,
    title: 'Sustainability',
    description:
      'We are committed to promoting sustainability in our construction practices by utilizing eco-friendly materials and technologies, and minimizing our impact on the environment.',
  },
]

export function AboutContent() {
  return (
    <>
      <section className="relative pt-32 pb-16 bg-primary-900">
        <div className="section-container text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-secondary-400">
            Denso Construction
          </p>
          <h1 className="text-4xl font-bold text-white sm:text-5xl">About Us</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-neutral-300">
            We pride ourselves on building strong, long-lasting relationships with
            our clients, and delivering construction projects that exceed
            expectations.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="section-container">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold text-neutral-900">
                How Denso Construction Was Founded
              </h2>
              <div className="mt-6 space-y-4 text-neutral-600 leading-relaxed">
                <p>
                  Mashosho Mackson Dumazi is a highly skilled Civil Engineer with
                  extensive experience in the construction industry. He has a
                  passion for managing and delivering successful projects, and has
                  been involved in various projects for big construction companies
                  throughout his career.
                </p>
                <p>
                  With his vast knowledge and expertise, Mashosho Mackson Dumazi
                  founded Denso Construction, a reputable construction company
                  that has gained recognition in the industry for its exceptional
                  workmanship and customer satisfaction. As the Founder and Owner
                  of Denso Construction, Mashosho Mackson Dumazi oversees all
                  aspects of the business, including project management,
                  logistics, and staff recruitment.
                </p>
                <p>
                  Under Mashosho Mackson Dumazi&apos;s leadership, Denso
                  Construction has grown to have a team of 15 permanent staff
                  members who are committed to delivering high-quality work on
                  every project. In addition, Mashosho Mackson Dumazi hires
                  temporary staff as needed to ensure that each project is
                  completed efficiently and on time.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="aspect-[4/5] overflow-hidden rounded-2xl">
                <img
                  src={team[0].image}
                  alt={team[0].name}
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80'
                  }}
                />
              </div>
              <div className="absolute -bottom-6 -left-6 rounded-xl bg-white p-6 shadow-xl">
                <p className="text-lg font-bold text-neutral-900">{team[0].name}</p>
                <p className="text-sm text-secondary-500">{team[0].role}</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-neutral-50">
        <div className="section-container">
          <SectionHeading
            title="Our Vision"
            subtitle="As Denso Construction, our vision is to be a leading construction company that provides exceptional services to our clients, while also fostering an environment of innovation, collaboration, and excellence within our team."
          />

          <div className="mx-auto max-w-3xl">
            <ul className="space-y-4">
              {[
                'Delivering high-quality construction projects that meet and exceed our clients\u2019 expectations.',
                'Building long-term relationships with our clients, suppliers, and partners based on trust, respect, and mutual benefit.',
                'Embracing innovation and new technologies to continuously improve our processes, operations, and services.',
                'Cultivating a team of highly skilled professionals who are dedicated to delivering exceptional workmanship and outstanding customer service.',
                'Operating with integrity, transparency, and accountability in all our dealings, and adhering to ethical business practices at all times.',
              ].map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-start gap-3 rounded-lg bg-white p-4 shadow-sm"
                >
                  <span className="mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-secondary-100 text-xs font-bold text-secondary-600 shrink-0">
                    {index + 1}
                  </span>
                  <span className="text-neutral-700">{item}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="section-container">
          <SectionHeading
            title="Our Core Values"
            subtitle="The principles that guide everything we do"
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

      <section className="section-padding bg-gradient-to-r from-primary-500 to-primary-700">
        <div className="section-container text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Let us work together to bring your vision to life
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-neutral-200">
            Make a positive impact on the world around us with Denso Construction.
          </p>
          <a
            href="tel:+27730047225"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-secondary-500 px-8 py-3.5 text-base font-semibold text-white transition-colors hover:bg-secondary-600"
          >
            <Phone size={20} />
            Call Now
          </a>
        </div>
      </section>
    </>
  )
}
