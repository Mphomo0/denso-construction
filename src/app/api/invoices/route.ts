import { NextRequest, NextResponse } from 'next/server'
import { initialInvoices } from '@/data/invoices'
import { generateId } from '@/lib/utils'

let invoices = [...initialInvoices]

export async function GET() {
  return NextResponse.json(invoices)
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  const newInvoice = {
    id: generateId(),
    ...body,
    createdAt: new Date().toISOString().split('T')[0],
  }
  invoices.unshift(newInvoice)
  return NextResponse.json(invoices)
}

export async function PUT(req: NextRequest) {
  const body = await req.json()
  invoices = invoices.map((inv) =>
    inv.id === body.id ? { ...inv, ...body } : inv
  )
  return NextResponse.json(invoices)
}
