'use client'

import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

interface StatCardProps {
  label: string
  value: number
  icon: React.ReactNode
  className?: string
  prefix?: string
}

export function StatCard({ label, value, icon, className, prefix = '' }: StatCardProps) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const duration = 1500
    const steps = 30
    const increment = value / steps
    let current = 0
    const timer = setInterval(() => {
      current += increment
      if (current >= value) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)
    return () => clearInterval(timer)
  }, [value])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={cn(
        'rounded-xl border border-neutral-200 bg-white p-6 shadow-sm',
        className
      )}
    >
      <div className="flex items-center justify-between">
        <div className="rounded-lg bg-primary-50 p-3 text-primary-500">
          {icon}
        </div>
      </div>
      <p className="mt-4 text-3xl font-bold text-neutral-900">
        {prefix}{count}
      </p>
      <p className="mt-1 text-sm text-neutral-500">{label}</p>
    </motion.div>
  )
}
