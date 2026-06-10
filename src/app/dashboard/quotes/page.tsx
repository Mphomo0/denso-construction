'use client'

import { useState, useEffect } from 'react'
import { Plus, FileText } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Modal } from '@/components/ui/modal'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { formatCurrency, formatDate, generateQuoteNumber } from '@/lib/utils'
import { Quote, QuoteItem } from '@/lib/types'

const statusVariants: Record<string, 'success' | 'warning' | 'info' | 'danger'> = {
  accepted: 'success',
  sent: 'info',
  draft: 'warning',
  rejected: 'danger',
}

export default function QuotesPage() {
  const [quotes, setQuotes] = useState<Quote[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [form, setForm] = useState({
    clientName: '',
    clientEmail: '',
    clientPhone: '',
    notes: '',
    validUntil: '',
  })
  const [items, setItems] = useState<QuoteItem[]>([
    { description: '', quantity: 1, unitPrice: 0 },
  ])

  useEffect(() => {
    fetch('/api/quotes')
      .then((res) => res.json())
      .then(setQuotes)
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const subtotal = items.reduce(
      (sum, item) => sum + item.quantity * item.unitPrice,
      0
    )
    const tax = subtotal * 0.15
    const total = subtotal + tax

    const res = await fetch('/api/quotes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...form,
        items,
        quoteNumber: generateQuoteNumber(),
        subtotal,
        tax,
        total,
        status: 'draft',
      }),
    })
    const updated = await res.json()
    setQuotes(updated)
    setIsOpen(false)
    setForm({ clientName: '', clientEmail: '', clientPhone: '', notes: '', validUntil: '' })
    setItems([{ description: '', quantity: 1, unitPrice: 0 }])
  }

  const addItem = () => {
    setItems([...items, { description: '', quantity: 1, unitPrice: 0 }])
  }

  const updateItem = (index: number, field: keyof QuoteItem, value: string | number) => {
    const updated = [...items] as QuoteItem[]
    ;(updated[index] as unknown as Record<string, string | number>)[field] = value
    setItems(updated)
  }

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index))
  }

  const subtotal = items.reduce(
    (sum, item) => sum + item.quantity * item.unitPrice,
    0
  )
  const tax = subtotal * 0.15
  const total = subtotal + tax

  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-neutral-900">Quotes</h1>
            <p className="mt-1 text-sm text-neutral-500">
              Create and manage client quotes
            </p>
          </div>
          <Button onClick={() => setIsOpen(true)}>
            <Plus size={16} className="mr-2" />
            New Quote
          </Button>
        </div>
      </div>

      {quotes.length === 0 ? (
        <div className="text-center py-16">
          <FileText className="mx-auto h-12 w-12 text-neutral-300" />
          <h3 className="mt-4 text-lg font-semibold text-neutral-900">No quotes yet</h3>
          <p className="mt-2 text-sm text-neutral-500">Create your first quote to get started.</p>
          <Button className="mt-4" onClick={() => setIsOpen(true)}>
            <Plus size={16} className="mr-2" />
            New Quote
          </Button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {quotes.map((quote) => (
            <Card key={quote.id} hover>
              <div className="flex items-start justify-between mb-3">
                <Badge variant={(statusVariants[quote.status] || 'default') as 'success' | 'warning' | 'danger' | 'info'}>
                  {quote.status}
                </Badge>
                <span className="text-xs text-neutral-400">
                  {formatDate(quote.createdAt)}
                </span>
              </div>
              <p className="text-xs text-neutral-500 mb-1 font-mono">{quote.quoteNumber}</p>
              <p className="font-semibold text-neutral-900 mb-1">
                {quote.clientName}
              </p>
              <p className="text-lg font-bold text-primary-500">
                {formatCurrency(quote.total)}
              </p>
              <p className="text-xs text-neutral-400 mt-2">
                Valid until: {formatDate(quote.validUntil)}
              </p>
            </Card>
          ))}
        </div>
      )}

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="New Quote"
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input
              id="qClientName"
              label="Client Name"
              required
              value={form.clientName}
              onChange={(e) => setForm({ ...form, clientName: e.target.value })}
            />
            <Input
              id="qClientEmail"
              label="Client Email"
              type="email"
              required
              value={form.clientEmail}
              onChange={(e) => setForm({ ...form, clientEmail: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input
              id="qClientPhone"
              label="Client Phone"
              required
              value={form.clientPhone}
              onChange={(e) => setForm({ ...form, clientPhone: e.target.value })}
            />
            <Input
              id="qValidUntil"
              label="Valid Until"
              type="date"
              required
              value={form.validUntil}
              onChange={(e) => setForm({ ...form, validUntil: e.target.value })}
            />
          </div>

          <div className="rounded-lg border border-neutral-200 p-4">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-medium text-neutral-700">Line Items</p>
              <Button type="button" variant="ghost" size="sm" onClick={addItem}>
                <Plus size={14} className="mr-1" />
                Add Item
              </Button>
            </div>
            {items.map((item, index) => (
              <div key={index} className="mb-3 grid grid-cols-12 gap-2 items-end">
                <div className="col-span-5">
                  <Input
                    placeholder="Description"
                    value={item.description}
                    onChange={(e) =>
                      updateItem(index, 'description', e.target.value)
                    }
                  />
                </div>
                <div className="col-span-2">
                  <Input
                    type="number"
                    placeholder="Qty"
                    value={item.quantity}
                    onChange={(e) =>
                      updateItem(index, 'quantity', Number(e.target.value))
                    }
                  />
                </div>
                <div className="col-span-3">
                  <Input
                    type="number"
                    placeholder="Unit Price"
                    value={item.unitPrice}
                    onChange={(e) =>
                      updateItem(index, 'unitPrice', Number(e.target.value))
                    }
                  />
                </div>
                <div className="col-span-2">
                  <button
                    type="button"
                    onClick={() => removeItem(index)}
                    className="w-full rounded-lg border border-red-200 px-3 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
            <div className="mt-4 border-t pt-3 text-right space-y-1">
              <p className="text-sm text-neutral-600">
                Subtotal: {formatCurrency(subtotal)}
              </p>
              <p className="text-sm text-neutral-600">
                Tax (15%): {formatCurrency(tax)}
              </p>
              <p className="text-lg font-bold text-primary-500">
                Total: {formatCurrency(total)}
              </p>
            </div>
          </div>

          <Textarea
            id="qNotes"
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
            <Button type="submit">Create Quote</Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
