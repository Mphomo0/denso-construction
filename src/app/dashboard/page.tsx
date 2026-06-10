'use client'

import { useState, useEffect } from 'react'
import {
  CalendarCheck,
  FileText,
  Receipt,
  FolderKanban,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  DollarSign,
  Clock,
  CheckCircle2,
  AlertCircle,
  BarChart3,
} from 'lucide-react'
import { Booking, Invoice, DashboardProject } from '@/lib/types'
import { Badge } from '@/components/ui/badge'
import { formatCurrency, formatDate } from '@/lib/utils'

interface Stats {
  totalBookings: number
  pendingBookings: number
  pendingQuotes: number
  paidInvoices: number
  unpaidInvoices: number
  activeProjects: number
  totalRevenue: number
}

export default function DashboardOverview() {
  const [stats, setStats] = useState<Stats>({
    totalBookings: 0,
    pendingBookings: 0,
    pendingQuotes: 0,
    paidInvoices: 0,
    unpaidInvoices: 0,
    activeProjects: 0,
    totalRevenue: 0,
  })
  const [recentBookings, setRecentBookings] = useState<Booking[]>([])
  const [recentInvoices, setRecentInvoices] = useState<Invoice[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchStats() {
      try {
        const [bookingsRes, quotesRes, invoicesRes, projectsRes] =
          await Promise.all([
            fetch('/api/bookings'),
            fetch('/api/quotes'),
            fetch('/api/invoices'),
            fetch('/api/projects'),
          ])
        const bookings: Booking[] = await bookingsRes.json()
        const quotes: { status: string }[] = await quotesRes.json()
        const invoices: Invoice[] = await invoicesRes.json()
        const projects: DashboardProject[] = await projectsRes.json()

        setStats({
          totalBookings: bookings.length,
          pendingBookings: bookings.filter((b) => b.status === 'pending').length,
          pendingQuotes: quotes.filter((q) => q.status === 'draft').length,
          paidInvoices: invoices.filter((i) => i.status === 'paid').length,
          unpaidInvoices: invoices.filter((i) => i.status === 'pending' || i.status === 'overdue').length,
          activeProjects: projects.filter((p) => p.status === 'active').length,
          totalRevenue: invoices
            .filter((i) => i.status === 'paid')
            .reduce((sum, i) => sum + i.total, 0),
        })
        setRecentBookings(bookings.slice(0, 5))
        setRecentInvoices(invoices.slice(0, 5))
      } catch (error) {
        console.error('Failed to fetch dashboard stats:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchStats()
  }, [])

  const statCards = [
    {
      label: 'Total Revenue',
      value: formatCurrency(stats.totalRevenue),
      icon: DollarSign,
      trend: `${stats.paidInvoices} paid invoices`,
      trendUp: true,
      gradient: 'from-emerald-500 to-emerald-600',
      lightBg: 'bg-emerald-50',
    },
    {
      label: 'Active Projects',
      value: stats.activeProjects,
      icon: FolderKanban,
      trend: stats.activeProjects > 0 ? 'On track' : 'No active projects',
      trendUp: stats.activeProjects > 0,
      gradient: 'from-blue-500 to-blue-600',
      lightBg: 'bg-blue-50',
    },
    {
      label: 'Pending Quotes',
      value: stats.pendingQuotes,
      icon: FileText,
      trend: 'Awaiting response',
      trendUp: false,
      gradient: 'from-amber-500 to-amber-600',
      lightBg: 'bg-amber-50',
    },
    {
      label: 'Total Bookings',
      value: stats.totalBookings,
      icon: CalendarCheck,
      trend: `${stats.pendingBookings} pending`,
      trendUp: stats.pendingBookings > 0,
      gradient: 'from-violet-500 to-violet-600',
      lightBg: 'bg-violet-50',
    },
  ]

  const quickStats = [
    {
      label: 'Paid Invoices',
      value: stats.paidInvoices,
      icon: CheckCircle2,
      color: 'text-emerald-500',
      bg: 'bg-emerald-50',
    },
    {
      label: 'Unpaid Invoices',
      value: stats.unpaidInvoices,
      icon: AlertCircle,
      color: 'text-red-500',
      bg: 'bg-red-50',
    },
    {
      label: 'Pending Bookings',
      value: stats.pendingBookings,
      icon: Clock,
      color: 'text-amber-500',
      bg: 'bg-amber-50',
    },
    {
      label: 'Pending Quotes',
      value: stats.pendingQuotes,
      icon: BarChart3,
      color: 'text-blue-500',
      bg: 'bg-blue-50',
    },
  ]

  if (loading) {
    return (
      <div className="flex items-center justify-center py-32">
        <div className="flex flex-col items-center gap-4">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-neutral-200 border-t-secondary-500" />
          <p className="text-sm text-neutral-500">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-neutral-900">Dashboard Overview</h1>
        <p className="mt-1 text-sm text-neutral-500">
          Monitor your construction business performance at a glance
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat) => (
          <div
            key={stat.label}
            className="relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm border border-neutral-100 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-neutral-500">{stat.label}</p>
                <p className="mt-2 text-3xl font-bold text-neutral-900">{stat.value}</p>
              </div>
              <div className={`rounded-xl bg-gradient-to-br ${stat.gradient} p-3 text-white shadow-lg`}>
                <stat.icon size={22} />
              </div>
            </div>
            <div className="mt-4 flex items-center gap-1.5">
              {stat.trendUp ? (
                <TrendingUp size={14} className="text-emerald-500" />
              ) : (
                <TrendingDown size={14} className="text-amber-500" />
              )}
              <span className={`text-xs font-medium ${stat.trendUp ? 'text-emerald-600' : 'text-amber-600'}`}>
                {stat.trend}
              </span>
            </div>
            <div className={`absolute -right-4 -bottom-4 h-24 w-24 rounded-full ${stat.lightBg} opacity-50`} />
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {quickStats.map((stat) => (
          <div
            key={stat.label}
            className="flex items-center gap-4 rounded-xl bg-white p-4 shadow-sm border border-neutral-100"
          >
            <div className={`rounded-lg ${stat.bg} p-2.5`}>
              <stat.icon size={18} className={stat.color} />
            </div>
            <div>
              <p className="text-2xl font-bold text-neutral-900">{stat.value}</p>
              <p className="text-xs text-neutral-500">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-neutral-100 bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-neutral-900">
              Recent Bookings
            </h2>
            <a
              href="/dashboard/bookings"
              className="flex items-center gap-1 text-sm font-medium text-secondary-500 hover:text-secondary-600 transition-colors"
            >
              View All <ArrowUpRight size={14} />
            </a>
          </div>
          {recentBookings.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="rounded-full bg-neutral-100 p-4 mb-3">
                <CalendarCheck size={24} className="text-neutral-400" />
              </div>
              <p className="text-sm font-medium text-neutral-900">No bookings yet</p>
              <p className="text-xs text-neutral-500 mt-1">Bookings will appear here</p>
            </div>
          ) : (
            <div className="space-y-3">
              {recentBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="flex items-center justify-between rounded-xl bg-neutral-50 p-3.5 transition-colors hover:bg-neutral-100"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 text-white flex items-center justify-center text-sm font-bold">
                      {booking.clientName.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-neutral-900">
                        {booking.clientName}
                      </p>
                      <p className="text-xs text-neutral-500">
                        {booking.service}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge
                      variant={
                        booking.status === 'confirmed'
                          ? 'success'
                          : booking.status === 'pending'
                          ? 'warning'
                          : booking.status === 'cancelled'
                          ? 'danger'
                          : 'info'
                      }
                    >
                      {booking.status}
                    </Badge>
                    <p className="text-xs text-neutral-400 mt-1">
                      {formatDate(booking.date)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-neutral-100 bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-neutral-900">
              Recent Invoices
            </h2>
            <a
              href="/dashboard/invoices"
              className="flex items-center gap-1 text-sm font-medium text-secondary-500 hover:text-secondary-600 transition-colors"
            >
              View All <ArrowUpRight size={14} />
            </a>
          </div>
          {recentInvoices.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="rounded-full bg-neutral-100 p-4 mb-3">
                <Receipt size={24} className="text-neutral-400" />
              </div>
              <p className="text-sm font-medium text-neutral-900">No invoices yet</p>
              <p className="text-xs text-neutral-500 mt-1">Invoices will appear here</p>
            </div>
          ) : (
            <div className="space-y-3">
              {recentInvoices.map((invoice) => (
                <div
                  key={invoice.id}
                  className="flex items-center justify-between rounded-xl bg-neutral-50 p-3.5 transition-colors hover:bg-neutral-100"
                >
                  <div>
                    <p className="text-sm font-semibold text-neutral-900">
                      {invoice.clientName}
                    </p>
                    <p className="text-xs text-neutral-500 font-mono">
                      {invoice.invoiceNumber}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-neutral-900">
                      {formatCurrency(invoice.total)}
                    </p>
                    <Badge
                      variant={
                        invoice.status === 'paid'
                          ? 'success'
                          : invoice.status === 'pending'
                          ? 'warning'
                          : invoice.status === 'overdue'
                          ? 'danger'
                          : 'default'
                      }
                    >
                      {invoice.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
