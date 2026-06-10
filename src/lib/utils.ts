export function cn(...inputs: (string | boolean | undefined | null)[]) {
  return inputs.filter(Boolean).join(' ')
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-ZA', {
    style: 'currency',
    currency: 'ZAR',
    minimumFractionDigits: 2,
  }).format(amount)
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('en-ZA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 11)
}

export function generateInvoiceNumber(): string {
  const year = new Date().getFullYear()
  const num = Math.floor(Math.random() * 1000).toString().padStart(4, '0')
  return `INV-${year}-${num}`
}

export function generateQuoteNumber(): string {
  const year = new Date().getFullYear()
  const num = Math.floor(Math.random() * 1000).toString().padStart(4, '0')
  return `QTE-${year}-${num}`
}
