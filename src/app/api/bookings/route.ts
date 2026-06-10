import { NextRequest, NextResponse } from 'next/server'
import { initialBookings } from '@/data/bookings'
import { generateId } from '@/lib/utils'

let bookings = [...initialBookings]

export async function GET() {
  return NextResponse.json(bookings)
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  const newBooking = {
    id: generateId(),
    ...body,
    status: 'pending',
    createdAt: new Date().toISOString().split('T')[0],
  }
  bookings.unshift(newBooking)
  return NextResponse.json(bookings)
}

export async function PUT(req: NextRequest) {
  const body = await req.json()
  bookings = bookings.map((b) =>
    b.id === body.id ? { ...b, ...body } : b
  )
  return NextResponse.json(bookings)
}

export async function DELETE(req: NextRequest) {
  const { id } = await req.json()
  bookings = bookings.filter((b) => b.id !== id)
  return NextResponse.json(bookings)
}
