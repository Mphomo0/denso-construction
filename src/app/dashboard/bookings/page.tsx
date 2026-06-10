'use client'

import { useState, useEffect } from 'react'
import { Plus, Pencil, Trash2, CalendarCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Modal } from '@/components/ui/modal'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { formatDate } from '@/lib/utils'
import { Booking } from '@/lib/types'

const statusColors: Record<string, 'success' | 'warning' | 'danger' | 'info'> = {
  confirmed: 'success',
  pending: 'warning',
  cancelled: 'danger',
  completed: 'info',
}

export default function BookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [editing, setEditing] = useState<Booking | null>(null)
  const [form, setForm] = useState({
    clientName: '',
    email: '',
    phone: '',
    service: '',
    date: '',
    notes: '',
  })

  useEffect(() => {
    fetch('/api/bookings')
      .then((res) => res.json())
      .then(setBookings)
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const method = editing ? 'PUT' : 'POST'
    const body = editing ? { ...form, id: editing.id } : form

    const res = await fetch('/api/bookings', {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    const updated = await res.json()
    setBookings(updated)
    setIsOpen(false)
    setEditing(null)
    setForm({ clientName: '', email: '', phone: '', service: '', date: '', notes: '' })
  }

  const handleDelete = async (id: string) => {
    const res = await fetch('/api/bookings', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    })
    const updated = await res.json()
    setBookings(updated)
  }

  const openEdit = (booking: Booking) => {
    setEditing(booking)
    setForm({
      clientName: booking.clientName,
      email: booking.email,
      phone: booking.phone,
      service: booking.service,
      date: booking.date,
      notes: booking.notes,
    })
    setIsOpen(true)
  }

  const openCreate = () => {
    setEditing(null)
    setForm({ clientName: '', email: '', phone: '', service: '', date: '', notes: '' })
    setIsOpen(true)
  }

  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-neutral-900">Bookings</h1>
            <p className="mt-1 text-sm text-neutral-500">
              Manage client bookings and appointments
            </p>
          </div>
          <Button onClick={openCreate}>
            <Plus size={16} className="mr-2" />
            New Booking
          </Button>
        </div>
      </div>

      {bookings.length === 0 ? (
        <div className="text-center py-16">
          <CalendarCheck className="mx-auto h-12 w-12 text-neutral-300" />
          <h3 className="mt-4 text-lg font-semibold text-neutral-900">No bookings yet</h3>
          <p className="mt-2 text-sm text-neutral-500">Create your first booking to get started.</p>
          <Button className="mt-4" onClick={openCreate}>
            <Plus size={16} className="mr-2" />
            New Booking
          </Button>
        </div>
      ) : (
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-neutral-200">
                  <th className="py-3 pr-4 font-medium text-neutral-600">Client</th>
                  <th className="py-3 pr-4 font-medium text-neutral-600">Service</th>
                  <th className="py-3 pr-4 font-medium text-neutral-600">Date</th>
                  <th className="py-3 pr-4 font-medium text-neutral-600">Status</th>
                  <th className="py-3 font-medium text-neutral-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((booking) => (
                  <tr
                    key={booking.id}
                    className="border-b border-neutral-100 transition-colors hover:bg-neutral-50"
                  >
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-primary-100 text-primary-500 flex items-center justify-center text-xs font-bold">
                          {booking.clientName.charAt(0)}
                        </div>
                        <div>
                          <p className="font-medium text-neutral-900">
                            {booking.clientName}
                          </p>
                          <p className="text-xs text-neutral-500">{booking.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 pr-4 text-neutral-700">
                      {booking.service}
                    </td>
                    <td className="py-3 pr-4 text-neutral-700">
                      {formatDate(booking.date)}
                    </td>
                    <td className="py-3 pr-4">
                      <Badge variant={statusColors[booking.status]}>
                        {booking.status}
                      </Badge>
                    </td>
                    <td className="py-3">
                      <div className="flex gap-2">
                        <button
                          onClick={() => openEdit(booking)}
                          className="rounded p-1.5 text-neutral-400 transition-colors hover:bg-primary-50 hover:text-primary-500"
                          title="Edit"
                        >
                          <Pencil size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(booking.id)}
                          className="rounded p-1.5 text-neutral-400 transition-colors hover:bg-red-50 hover:text-red-500"
                          title="Delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title={editing ? 'Edit Booking' : 'New Booking'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            id="clientName"
            label="Client Name"
            required
            value={form.clientName}
            onChange={(e) => setForm({ ...form, clientName: e.target.value })}
          />
          <div className="grid grid-cols-2 gap-4">
            <Input
              id="email"
              label="Email"
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <Input
              id="phone"
              label="Phone"
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </div>
          <Input
            id="service"
            label="Service"
            required
            value={form.service}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
          />
          <Input
            id="date"
            label="Date"
            type="date"
            required
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
          />
          <Textarea
            id="notes"
            label="Notes"
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
          />
          <div className="flex justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="ghost"
              onClick={() => setIsOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit">
              {editing ? 'Update' : 'Create'} Booking
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
