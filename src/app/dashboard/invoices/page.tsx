'use client'

import { useState, useEffect } from 'react'
import { Plus, Receipt } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Modal } from '@/components/ui/modal'
import { Input } from '@/components/ui/input'
import { formatCurrency, formatDate, generateInvoiceNumber } from '@/lib/utils'
import { Invoice } from '@/lib/types'

interface InvoiceFormItem {
  description: string
  amount: number
}

export default function InvoicesPage() {
  const [invoices, setInvoices] = useState<Invoice[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [form, setForm] = useState({
    clientName: '',
    clientEmail: '',
    dueDate: '',
  })
  const [items, setItems] = useState<InvoiceFormItem[]>([
    { description: '', amount: 0 },
  ])

  useEffect(() => {
    fetch('/api/invoices')
      .then((res) => res.json())
      .then(setInvoices)
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const subtotal = items.reduce((sum, item) => sum + item.amount, 0)
    const tax = subtotal * 0.15
    const total = subtotal + tax

    const res = await fetch('/api/invoices', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...form,
        items,
        invoiceNumber: generateInvoiceNumber(),
        subtotal,
        tax,
        total,
        status: 'pending',
      }),
    })
    const updated = await res.json()
    setInvoices(updated)
    setIsOpen(false)
    setForm({ clientName: '', clientEmail: '', dueDate: '' })
    setItems([{ description: '', amount: 0 }])
  }

  const handleMarkPaid = async (id: string) => {
    const res = await fetch('/api/invoices', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status: 'paid', paidAt: new Date().toISOString() }),
    })
    const updated = await res.json()
    setInvoices(updated)
  }

  const addItem = () => setItems([...items, { description: '', amount: 0 }])

  const updateItem = (index: number, field: keyof InvoiceFormItem, value: string | number) => {
    const updated = [...items] as InvoiceFormItem[]
    ;(updated[index] as unknown as Record<string, string | number>)[field] = value
    setItems(updated)
  }

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index))
  }

  const subtotal = items.reduce((sum, item) => sum + item.amount, 0)
  const tax = subtotal * 0.15
  const total = subtotal + tax

  const pendingInvoices = invoices.filter((i) => i.status === 'pending' || i.status === 'overdue')
  const paidInvoices = invoices.filter((i) => i.status === 'paid')

  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-neutral-900">Invoices</h1>
            <p className="mt-1 text-sm text-neutral-500">
              Manage client invoices and payments
            </p>
          </div>
          <Button onClick={() => setIsOpen(true)}>
            <Plus size={16} className="mr-2" />
            New Invoice
          </Button>
        </div>
        <div className="mt-4 flex gap-4">
          <div className="rounded-lg bg-amber-50 px-4 py-2">
            <p className="text-xs text-amber-600">Pending</p>
            <p className="text-xl font-bold text-amber-700">{pendingInvoices.length}</p>
          </div>
          <div className="rounded-lg bg-green-50 px-4 py-2">
            <p className="text-xs text-green-600">Paid</p>
            <p className="text-xl font-bold text-green-700">{paidInvoices.length}</p>
          </div>
        </div>
      </div>

      {invoices.length === 0 ? (
        <div className="text-center py-16">
          <Receipt className="mx-auto h-12 w-12 text-neutral-300" />
          <h3 className="mt-4 text-lg font-semibold text-neutral-900">No invoices yet</h3>
          <p className="mt-2 text-sm text-neutral-500">Create your first invoice to get started.</p>
          <Button className="mt-4" onClick={() => setIsOpen(true)}>
            <Plus size={16} className="mr-2" />
            New Invoice
          </Button>
        </div>
      ) : (
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-neutral-200">
                  <th className="py-3 pr-4 font-medium text-neutral-600">Invoice</th>
                  <th className="py-3 pr-4 font-medium text-neutral-600">Client</th>
                  <th className="py-3 pr-4 font-medium text-neutral-600">Amount</th>
                  <th className="py-3 pr-4 font-medium text-neutral-600">Due Date</th>
                  <th className="py-3 pr-4 font-medium text-neutral-600">Status</th>
                  <th className="py-3 font-medium text-neutral-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((invoice) => (
                  <tr
                    key={invoice.id}
                    className="border-b border-neutral-100 transition-colors hover:bg-neutral-50"
                  >
                    <td className="py-3 pr-4">
                      <p className="font-medium text-neutral-900 font-mono">
                        {invoice.invoiceNumber}
                      </p>
                      <p className="text-xs text-neutral-500">
                        {formatDate(invoice.createdAt)}
                      </p>
                    </td>
                    <td className="py-3 pr-4">
                      <p className="text-neutral-700">{invoice.clientName}</p>
                    </td>
                    <td className="py-3 pr-4">
                      <p className="font-semibold text-neutral-900">
                        {formatCurrency(invoice.total)}
                      </p>
                    </td>
                    <td className="py-3 pr-4 text-neutral-700">
                      {formatDate(invoice.dueDate)}
                    </td>
                    <td className="py-3 pr-4">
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
                    </td>
                    <td className="py-3">
                      {invoice.status !== 'paid' && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleMarkPaid(invoice.id)}
                        >
                          Mark Paid
                        </Button>
                      )}
                      {invoice.status === 'paid' && invoice.paidAt && (
                        <span className="text-xs text-green-600">
                          Paid {formatDate(invoice.paidAt)}
                        </span>
                      )}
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
        title="New Invoice"
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input
              id="iClientName"
              label="Client Name"
              required
              value={form.clientName}
              onChange={(e) => setForm({ ...form, clientName: e.target.value })}
            />
            <Input
              id="iClientEmail"
              label="Client Email"
              type="email"
              required
              value={form.clientEmail}
              onChange={(e) => setForm({ ...form, clientEmail: e.target.value })}
            />
          </div>
          <Input
            id="iDueDate"
            label="Due Date"
            type="date"
            required
            value={form.dueDate}
            onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
          />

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
                <div className="col-span-7">
                  <Input
                    placeholder="Description"
                    value={item.description}
                    onChange={(e) =>
                      updateItem(index, 'description', e.target.value)
                    }
                  />
                </div>
                <div className="col-span-3">
                  <Input
                    type="number"
                    placeholder="Amount"
                    value={item.amount}
                    onChange={(e) =>
                      updateItem(index, 'amount', Number(e.target.value))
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

          <div className="flex justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="ghost"
              onClick={() => setIsOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit">Create Invoice</Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
