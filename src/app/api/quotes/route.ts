import { NextRequest, NextResponse } from 'next/server'
import { initialQuotes } from '@/data/quotes'
import { generateId } from '@/lib/utils'

const quotes = [...initialQuotes]

export async function GET() {
  return NextResponse.json(quotes)
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  const newQuote = {
    id: generateId(),
    ...body,
    createdAt: new Date().toISOString().split('T')[0],
  }
  quotes.unshift(newQuote)
  return NextResponse.json(quotes)
}
