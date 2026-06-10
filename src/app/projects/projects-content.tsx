'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { MapPin, ArrowUpRight } from 'lucide-react'
import { projects } from '@/data/projects'
import { formatCurrency } from '@/lib/utils'

export function ProjectsContent() {
  const [filter, setFilter] = useState<string>('All')

  const categories = ['All', 'Structural', 'Civil']
  const filtered =
    filter === 'All'
      ? projects
      : projects.filter((p) => p.category === filter)

  const statusConfig: Record<string, { label: string; class: string }> = {
    completed: { label: 'Completed', class: 'bg-green-100 text-green-700' },
    'in-progress': { label: 'In Progress', class: 'bg-secondary-100 text-secondary-700' },
    planned: { label: 'Planned', class: 'bg-blue-100 text-blue-700' },
  }

  return (
    <>
      <section className="relative pt-32 pb-16 bg-primary-900">
        <div className="section-container text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-secondary-400">
            Denso Construction
          </p>
          <h1 className="text-4xl font-bold text-white sm:text-5xl">
            Our Projects
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-neutral-300">
            Explore our portfolio of completed and ongoing construction projects
            across Southern Africa.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="section-container">
          <div className="mb-8 flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                  filter === cat
                    ? 'bg-primary-500 text-white'
                    : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((project) => {
                const status = statusConfig[project.status]
                return (
                  <motion.div
                    layout
                    key={project.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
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
                            <span className="text-xs text-neutral-400">
                              {project.category}
                            </span>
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
                          <div className="mt-3 flex items-center gap-1 text-sm font-medium text-primary-500 group-hover:text-secondary-500 transition-colors">
                            View Details <ArrowUpRight size={14} />
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </>
  )
}
