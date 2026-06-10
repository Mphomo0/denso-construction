'use client'

import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { projects } from '@/data/projects'
import { SectionHeading } from '@/components/ui/section-heading'
import { formatCurrency } from '@/lib/utils'

export function ProjectShowcase() {
  const displayProjects = projects.slice(0, 6)

  const statusConfig: Record<string, { label: string; class: string }> = {
    completed: { label: 'Completed', class: 'bg-green-100 text-green-700' },
    'in-progress': { label: 'In Progress', class: 'bg-secondary-100 text-secondary-700' },
    planned: { label: 'Planned', class: 'bg-blue-100 text-blue-700' },
  }

  return (
    <section className="section-padding bg-neutral-50">
      <div className="section-container">
        <SectionHeading
          title="Our Projects"
          subtitle="Take a look at some of our recent construction projects"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {displayProjects.map((project, index) => {
            const status = statusConfig[project.status]
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <Link href={`/projects/${project.slug}`} className="group block">
                  <div className="rounded-xl border border-neutral-200 bg-white overflow-hidden shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                    <div className="aspect-[16/10] overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <div className="p-5">
                      <div className="flex items-center justify-between mb-3">
                        <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${status.class}`}>
                          {status.label}
                        </span>
                        <span className="text-xs text-neutral-400">{project.category}</span>
                      </div>
                      <h3 className="text-lg font-semibold text-neutral-900 group-hover:text-secondary-500 transition-colors">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-sm text-neutral-600 line-clamp-2">
                        {project.description}
                      </p>
                      <div className="mt-4 flex items-center justify-between">
                        <div className="flex items-center gap-1 text-xs text-neutral-400">
                          <MapPin size={12} />
                          {project.location}
                        </div>
                        <span className="text-sm font-semibold text-secondary-500">
                          {formatCurrency(project.budget)}
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 text-center"
        >
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary-500 transition-colors hover:text-secondary-500"
          >
            View Full Gallery <ArrowUpRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
