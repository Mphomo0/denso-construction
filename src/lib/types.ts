export interface Service {
  id: string
  title: string
  description: string
  icon: string
  items: string[]
}

export interface Project {
  id: string
  title: string
  slug: string
  description: string
  category: string
  image: string
  images: string[]
  budget: number
  startDate: string
  endDate: string
  challenge: string
  status: 'completed' | 'in-progress' | 'planned'
  location: string
  client: string
  scope: string[]
}

export interface Testimonial {
  id: string
  name: string
  role: string
  content: string
  rating: number
}

export interface TeamMember {
  id: string
  name: string
  role: string
  bio: string
  image: string
}

export interface Booking {
  id: string
  clientName: string
  email: string
  phone: string
  service: string
  date: string
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled'
  notes: string
  createdAt: string
}

export interface QuoteItem {
  description: string
  quantity: number
  unitPrice: number
}

export interface Quote {
  id: string
  quoteNumber: string
  clientName: string
  clientEmail: string
  clientPhone: string
  items: QuoteItem[]
  subtotal: number
  tax: number
  total: number
  status: 'draft' | 'sent' | 'accepted' | 'rejected'
  notes: string
  createdAt: string
  validUntil: string
}

export interface Invoice {
  id: string
  invoiceNumber: string
  clientName: string
  clientEmail: string
  items: { description: string; amount: number }[]
  subtotal: number
  tax: number
  total: number
  status: 'pending' | 'paid' | 'overdue' | 'cancelled'
  dueDate: string
  createdAt: string
  paidAt?: string
}

export interface DashboardProject {
  id: string
  name: string
  description: string
  status: 'active' | 'completed'
  image: string
  startDate: string
  endDate?: string
  location: string
  budget?: number
  challenge?: string
  client?: string
}

export interface ContactForm {
  firstName: string
  email: string
  phone: string
  company?: string
  message: string
}

export interface NavLink {
  href: string
  label: string
}
