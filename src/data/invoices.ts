import { Invoice } from '@/lib/types'

export const initialInvoices: Invoice[] = [
  {
    id: 'i1',
    invoiceNumber: 'INV-2026-0001',
    clientName: 'Johann Kruger',
    clientEmail: 'johann.k@email.com',
    items: [
      { description: 'Excavator hire (3 days)', amount: 18000 },
      { description: 'Operator fee', amount: 9000 },
      { description: 'Transport fee', amount: 3000 },
    ],
    subtotal: 30000,
    tax: 4500,
    total: 34500,
    status: 'paid',
    dueDate: '2026-06-15',
    createdAt: '2026-06-01',
    paidAt: '2026-06-10',
  },
  {
    id: 'i2',
    invoiceNumber: 'INV-2026-0002',
    clientName: 'Thabo Mokoena',
    clientEmail: 'thabo.m@email.com',
    items: [
      { description: 'Foundation work - stage 1', amount: 55000 },
      { description: 'Materials', amount: 32000 },
    ],
    subtotal: 87000,
    tax: 13050,
    total: 100050,
    status: 'pending',
    dueDate: '2026-07-01',
    createdAt: '2026-06-05',
  },
  {
    id: 'i3',
    invoiceNumber: 'INV-2026-0003',
    clientName: 'Mike Brown',
    clientEmail: 'mike.b@email.com',
    items: [
      { description: 'Renovation deposit (30%)', amount: 127650 },
    ],
    subtotal: 127650,
    tax: 19147.5,
    total: 146797.5,
    status: 'overdue',
    dueDate: '2026-06-20',
    createdAt: '2026-06-08',
  },
]
