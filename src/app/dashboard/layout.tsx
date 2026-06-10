'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import {
  LayoutDashboard,
  CalendarCheck,
  FileText,
  Receipt,
  FolderKanban,
  LogOut,
  ChevronRight,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const sidebarLinks = [
  { href: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { href: '/dashboard/bookings', label: 'Bookings', icon: CalendarCheck },
  { href: '/dashboard/quotes', label: 'Quotes', icon: FileText },
  { href: '/dashboard/invoices', label: 'Invoices', icon: Receipt },
  { href: '/dashboard/projects', label: 'Projects', icon: FolderKanban },
]

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()

  return (
    <div className="flex min-h-screen bg-[#f0f2f5]">
      <aside className="fixed left-0 bottom-0 z-40 w-full border-t bg-white lg:sticky lg:top-0 lg:h-screen lg:w-72 lg:shrink-0 lg:border-t-0 lg:border-r lg:border-neutral-100">
        <div className="hidden lg:flex h-16 items-center border-b border-neutral-100 px-6">
          <Link href="/" className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-secondary-500 to-secondary-600 flex items-center justify-center shadow-lg shadow-secondary-500/20">
              <span className="text-xs font-bold text-white tracking-wide">DC</span>
            </div>
            <div>
              <span className="text-sm font-bold text-neutral-900 tracking-tight">DENSO</span>
              <span className="text-[11px] text-neutral-400 ml-1.5 font-medium">Dashboard</span>
            </div>
          </Link>
        </div>

        <nav className="flex justify-around lg:flex-col lg:justify-start lg:p-4 lg:gap-1">
          {sidebarLinks.map((link) => {
            const isActive =
              link.href === '/dashboard'
                ? pathname === '/dashboard'
                : pathname.startsWith(link.href)
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'flex items-center gap-3 py-2.5 px-3 text-xs font-medium transition-all lg:rounded-xl lg:px-4 lg:py-3 lg:text-sm',
                  isActive
                    ? 'bg-gradient-to-r from-secondary-500 to-secondary-600 text-white shadow-lg shadow-secondary-500/25 lg:font-semibold'
                    : 'text-neutral-500 hover:text-neutral-900 hover:bg-neutral-50 lg:hover:bg-neutral-100'
                )}
              >
                <link.icon size={20} className={isActive ? 'text-white' : ''} />
                <span className="flex-1">{link.label}</span>
                {isActive && (
                  <ChevronRight size={14} className="text-white/70 hidden lg:block" />
                )}
              </Link>
            )
          })}

          <div className="hidden lg:block lg:mt-auto lg:pt-4 lg:border-t lg:border-neutral-100 mt-auto">
            <Link
              href="/"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-neutral-400 hover:text-neutral-700 hover:bg-neutral-50 transition-colors"
            >
              <LogOut size={20} />
              <span>Back to Site</span>
            </Link>
          </div>
        </nav>
      </aside>

      <main className="flex-1 pb-20 lg:pb-0">
        <div className="sticky top-0 z-30 border-b border-neutral-100 bg-white/80 backdrop-blur-xl">
          <div className="flex items-center justify-between px-6 lg:px-8 h-16">
            <div>
              <h2 className="text-sm font-medium text-neutral-400">
                Welcome back
              </h2>
              <p className="text-sm font-semibold text-neutral-900">
                Denso Construction
              </p>
            </div>
            <Link
              href="/"
              className="hidden lg:inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-secondary-500 transition-colors"
            >
              <LogOut size={16} />
              Back to Site
            </Link>
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          {children}
        </div>
      </main>
    </div>
  )
}
