import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { serviceDetails, services } from '@/data/services'
import { ServiceDetailClient } from './client'

interface Props {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const service = serviceDetails.find((s) => s.id === id)
  if (!service) return { title: 'Service Not Found' }
  return {
    title: service.title,
    description: service.description,
  }
}

export async function generateStaticParams() {
  return services.map((service) => ({ id: service.id }))
}

export default async function ServiceDetailPage({ params }: Props) {
  const { id } = await params
  const service = serviceDetails.find((s) => s.id === id)
  if (!service) notFound()

  const relatedServices = services.filter((s) => s.id !== id)

  return <ServiceDetailClient service={service} relatedServices={relatedServices} />
}
