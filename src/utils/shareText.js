import { calcTotals, formatCurrency, formatDate, getBalance } from './calc'

// A plain-text summary of an invoice, ready to email or paste into WhatsApp.
export function buildInvoiceText({ invoice, client, payments, businessProfile }) {
  const totals = calcTotals(invoice)
  const balance = getBalance(invoice, payments)
  const lines = []

  lines.push(`Invoice ${invoice.number}${businessProfile ? ` from ${businessProfile.name}` : ''}`)
  if (client) lines.push(`Billed to: ${client.name}`)
  lines.push(`Issued: ${formatDate(invoice.issueDate)}`)
  lines.push(`Due: ${formatDate(invoice.dueDate)}`)
  lines.push('')
  invoice.items.forEach((item) => {
    lines.push(`- ${item.description}: ${item.quantity} x ${formatCurrency(item.unitPrice)}`)
  })
  lines.push('')
  lines.push(`Total: ${formatCurrency(totals.total)}`)
  lines.push(balance > 0 ? `Amount due: ${formatCurrency(balance)}` : 'Paid in full. Thank you!')

  if (businessProfile && businessProfile.paymentDetails && balance > 0) {
    lines.push('')
    lines.push('How to pay:')
    lines.push(businessProfile.paymentDetails)
  }
  if (invoice.terms) {
    lines.push('')
    lines.push(invoice.terms)
  }
  return lines.join('\n')
}

// A link that opens the person's email app with the message already written
export function buildMailto(email, subject, body) {
  return `mailto:${email.trim()}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}