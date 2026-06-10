'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'

export function ContactContent() {
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    firstName: '',
    email: '',
    phone: '',
    company: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <section className="relative pt-32 pb-16 bg-primary-900">
        <div className="section-container text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-secondary-400">
            Denso Construction
          </p>
          <h1 className="text-4xl font-bold text-white sm:text-5xl">
            Contact Us
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-neutral-300">
            Contact us today to learn more about our services, and how we can
            help you achieve your construction goals. Let us work together to
            bring your vision to life.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="section-container">
          <div className="grid gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl font-bold text-neutral-900">
                Get In Touch
              </h2>
              <p className="mt-2 text-neutral-600">
                We&apos;d love to hear from you. Fill out the form and we&apos;ll
                get back to you as soon as possible.
              </p>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-8 rounded-xl bg-green-50 p-8 text-center"
                >
                  <CheckCircle className="mx-auto h-12 w-12 text-green-500" />
                  <h3 className="mt-4 text-lg font-semibold text-green-800">
                    Message Sent!
                  </h3>
                  <p className="mt-2 text-green-600">
                    Thank you for reaching out. We will get back to you shortly.
                  </p>
                  <Button
                    variant="outline"
                    className="mt-4"
                    onClick={() => {
                      setSubmitted(false)
                      setFormData({
                        firstName: '',
                        email: '',
                        phone: '',
                        company: '',
                        message: '',
                      })
                    }}
                  >
                    Send Another Message
                  </Button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Input
                      id="firstName"
                      label="First Name *"
                      required
                      value={formData.firstName}
                      onChange={(e) =>
                        setFormData({ ...formData, firstName: e.target.value })
                      }
                    />
                    <Input
                      id="email"
                      type="email"
                      label="Email Address *"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                    />
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Input
                      id="phone"
                      type="tel"
                      label="Phone Number"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                    />
                    <Input
                      id="company"
                      label="Company Name (Optional)"
                      value={formData.company}
                      onChange={(e) =>
                        setFormData({ ...formData, company: e.target.value })
                      }
                    />
                  </div>
                  <Textarea
                    id="message"
                    label="Message"
                    required
                    maxLength={180}
                    rows={4}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                  />
                  <Button type="submit" size="lg" className="w-full sm:w-auto">
                    <Send size={16} className="mr-2" />
                    Send Message
                  </Button>
                </form>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="rounded-xl bg-primary-50 p-6">
                <h3 className="text-lg font-semibold text-neutral-900">
                  Contact Information
                </h3>
                <div className="mt-6 space-y-4">
                  <a
                    href="tel:+27730047225"
                    className="flex items-center gap-3 text-neutral-700 transition-colors hover:text-primary-500"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-100 text-primary-500">
                      <Phone size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Phone</p>
                      <p className="text-sm text-neutral-500">
                        +27 73 004 7225
                      </p>
                    </div>
                  </a>
                  <a
                    href="mailto:info@densoconstruction.co.za"
                    className="flex items-center gap-3 text-neutral-700 transition-colors hover:text-primary-500"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-100 text-primary-500">
                      <Mail size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Email</p>
                      <p className="text-sm text-neutral-500">
                        info@densoconstruction.co.za
                      </p>
                    </div>
                  </a>
                  <a
                    href="https://goo.gl/maps/mNDfduDeDbXv5ou86"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-neutral-700 transition-colors hover:text-primary-500"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-100 text-primary-500">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Address</p>
                      <p className="text-sm text-neutral-500">
                        107 Mphudufufu, Atteridgeville, Pretoria, 0006
                      </p>
                    </div>
                  </a>
                  <div className="flex items-center gap-3 text-neutral-700">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-100 text-primary-500">
                      <Clock size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Office Hours</p>
                      <p className="text-sm text-neutral-500">
                        Mon-Fri 08:00am - 05:00pm
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-neutral-50 p-6">
                <h3 className="text-lg font-semibold text-neutral-900">
                  Connect With Us
                </h3>
                <p className="mt-2 text-sm text-neutral-600">
                  Follow us on social media for the latest updates and projects.
                </p>
                <div className="mt-4 flex gap-3">
                  <a
                    href="https://www.facebook.com/profile.php?id=100089679951600"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-100 text-primary-500 transition-colors hover:bg-primary-200"
                  >
                    <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </a>
                  <a
                    href="https://www.linkedin.com/company/denso-construction/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-100 text-primary-500 transition-colors hover:bg-primary-200"
                  >
                    <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </a>
                </div>
              </div>

              <div className="overflow-hidden rounded-xl">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3590.0!2d28.0!3d-25.77!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDQ2JzEyLjAiUyAyOMKwMDAnMDAuMCJF!5e0!3m2!1sen!2sza!4v1"
                  width="100%"
                  height="250"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Denso Construction Location"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}
