'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  Calendar,
  MapPin,
  Briefcase,
  Target,
  CheckCircle2,
} from 'lucide-react'
import type { Project } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { formatCurrency, formatDate } from '@/lib/utils'

interface Props {
  project: Project
  status: { label: string; class: string }
}

export function ProjectDetailClient({ project, status }: Props) {
  const [selectedImage, setSelectedImage] = useState(0)

  return (
    <>
      <section className="relative pt-32 pb-16 bg-primary-900">
        <div className="section-container">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm text-neutral-300 hover:text-white transition-colors mb-6"
          >
            <ArrowLeft size={16} />
            Back to Projects
          </Link>
          <div className="max-w-3xl">
            <span className={`inline-block rounded-full px-3 py-1 text-xs font-medium mb-4 ${status.class}`}>
              {status.label}
            </span>
            <h1 className="text-4xl font-bold text-white sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-4 text-lg text-neutral-300">
              {project.description}
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="section-container">
          <div className="grid gap-12 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-8">
              <div className="overflow-hidden rounded-2xl">
                <motion.img
                  key={selectedImage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  src={project.images[selectedImage]}
                  alt={project.title}
                  className="w-full aspect-[16/9] object-cover"
                />
              </div>
              {project.images.length > 1 && (
                <div className="flex gap-3">
                  {project.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedImage(i)}
                      className={`overflow-hidden rounded-lg flex-shrink-0 transition-all ${
                        i === selectedImage
                          ? 'ring-2 ring-secondary-500 ring-offset-2'
                          : 'opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={img}
                        alt=""
                        className="h-20 w-28 object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}

              <div>
                <h2 className="text-2xl font-bold text-neutral-900 mb-4">
                  The Challenge
                </h2>
                <p className="text-neutral-600 leading-relaxed">
                  {project.challenge}
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-neutral-900 mb-4">
                  Scope of Work
                </h2>
                <ul className="space-y-3">
                  {project.scope.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 size={20} className="text-secondary-500 shrink-0 mt-0.5" />
                      <span className="text-neutral-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-neutral-900 mb-4">
                  Project Details
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Briefcase size={18} className="text-neutral-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-neutral-900">Client</p>
                      <p className="text-sm text-neutral-500">{project.client}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin size={18} className="text-neutral-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-neutral-900">Location</p>
                      <p className="text-sm text-neutral-500">{project.location}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Calendar size={18} className="text-neutral-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-neutral-900">Start Date</p>
                      <p className="text-sm text-neutral-500">{formatDate(project.startDate)}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Calendar size={18} className="text-neutral-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-neutral-900">End Date</p>
                      <p className="text-sm text-neutral-500">{formatDate(project.endDate)}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Target size={18} className="text-neutral-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-neutral-900">Budget</p>
                      <p className="text-lg font-bold text-secondary-500">
                        {formatCurrency(project.budget)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-6">
                <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                  Category
                </h3>
                <span className="inline-block rounded-full bg-primary-500 text-white px-4 py-1.5 text-sm font-medium">
                  {project.category}
                </span>
              </div>

              <div className="text-center">
                <Link href="/contact">
                  <Button size="lg" className="w-full">
                    Start a Similar Project
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
