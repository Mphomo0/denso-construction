'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { testimonials } from '@/data/testimonials'
import { SectionHeading } from '@/components/ui/section-heading'

export function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1)
      setCurrent((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const goTo = (index: number) => {
    setDirection(index > current ? 1 : -1)
    setCurrent(index)
  }

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 300 : -300, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -300 : 300, opacity: 0 }),
  }

  return (
    <section className="section-padding bg-primary-900">
      <div className="section-container">
        <SectionHeading
          title="What Our Clients Say"
          subtitle="Hear from the clients we've had the privilege to work with"
          light
        />

        <div className="relative mx-auto max-w-3xl">
          <div className="overflow-hidden">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: 'easeInOut' }}
                className="text-center"
              >
                <div className="mb-4 flex justify-center gap-1">
                  {Array.from({ length: testimonials[current].rating }).map(
                    (_, i) => (
                      <Star
                        key={i}
                        size={20}
                        className="fill-secondary-400 text-secondary-400"
                      />
                    )
                  )}
                </div>
                <blockquote className="mb-6 text-lg leading-relaxed text-neutral-200 italic md:text-xl">
                  &ldquo;{testimonials[current].content}&rdquo;
                </blockquote>
                <div>
                  <p className="font-semibold text-white">
                    {testimonials[current].name}
                  </p>
                  <p className="text-sm text-secondary-400">
                    {testimonials[current].role}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={() => {
                setDirection(-1)
                setCurrent(
                  (prev) =>
                    (prev - 1 + testimonials.length) % testimonials.length
                )
              }}
              className="rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
            >
              <ChevronLeft size={20} />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goTo(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === current
                      ? 'w-8 bg-secondary-400'
                      : 'w-2 bg-white/30'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={() => {
                setDirection(1)
                setCurrent((prev) => (prev + 1) % testimonials.length)
              }}
              className="rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
