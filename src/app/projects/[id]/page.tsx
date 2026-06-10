import { notFound } from 'next/navigation'
import { projects } from '@/data/projects'
import type { Metadata } from 'next'
import { ProjectDetailClient } from './client'

interface Props {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  return projects.map((p) => ({ id: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const project = projects.find((p) => p.slug === id)
  if (!project) return {}
  return {
    title: project.title,
    description: project.description,
  }
}

export default async function ProjectDetailPage({ params }: Props) {
  const { id } = await params
  const project = projects.find((p) => p.slug === id)
  if (!project) notFound()

  const statusConfig = {
    completed: { label: 'Completed', class: 'bg-green-100 text-green-700' },
    'in-progress': { label: 'In Progress', class: 'bg-secondary-100 text-secondary-700' },
    planned: { label: 'Planned', class: 'bg-blue-100 text-blue-700' },
  }

  const status = statusConfig[project.status]

  return <ProjectDetailClient project={project} status={status} />
}
