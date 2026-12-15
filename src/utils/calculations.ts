import { getCurrencyConfig } from '../data/currencies';
import { InvoiceData, InvoiceTotals } from '../types/invoice';

export function calculateTotals(invoice: InvoiceData): InvoiceTotals {
  const subtotal = invoice.items.reduce((sum, item) => {
    const qty = Number.isFinite(item.quantity) ? Math.max(0, item.quantity) : 0;
    const rate = Number.isFinite(item.rate) ? Math.max(0, item.rate) : 0;
    return sum + qty * rate;
  }, 0);

  const rawDiscount = Number.isFinite(invoice.discountValue) ? Math.max(0, invoice.discountValue) : 0;
  const discountAmount =
    invoice.discountType === 'percent'
      ? Math.min(subtotal, (subtotal * Math.min(100, rawDiscount)) / 100)
      : Math.min(subtotal, rawDiscount);

  const taxableSubtotal = Math.max(0, subtotal - discountAmount);
  const taxRate = Number.isFinite(invoice.taxRate) ? Math.max(0, invoice.taxRate) : 0;
  const taxAmount = (taxableSubtotal * taxRate) / 100;
  const shippingAmount = Number.isFinite(invoice.shipping) ? Math.max(0, invoice.shipping) : 0;
  const total = taxableSubtotal + taxAmount + shippingAmount;
  const amountPaid = Number.isFinite(invoice.amountPaid) ? Math.max(0, invoice.amountPaid) : 0;
  const balanceDue = Math.max(0, total - amountPaid);

  return {
    subtotal,
    discountAmount,
    taxableSubtotal,
    taxAmount,
    shippingAmount,
    total,
    amountPaid,
    balanceDue,
  };
}

export function formatMoney(amount: number, currencyCode: string, forPdf = false): string {
  const cfg = getCurrencyConfig(currencyCode);
  const safe = Number.isFinite(amount) ? amount : 0;
  const formattedNumber = safe.toLocaleString('en-US', {
    minimumFractionDigits: cfg.decimals,
    maximumFractionDigits: cfg.decimals,
  });
  const symbol = forPdf ? cfg.pdfSymbol : cfg.symbol;
  return `${symbol}${formattedNumber}`;
}

export function formatDisplayDate(isoDate: string): string {
  if (!isoDate) return '—';
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) return isoDate;
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function incrementInvoiceNumber(current: string): string {
  const match = current.match(/^(.*?)(\d+)(\D*)$/);
  if (!match) {
    return current ? `${current}-2` : 'INV-002';
  }
  const [, prefix, numStr, suffix] = match;
  const nextNum = String(parseInt(numStr, 10) + 1).padStart(numStr.length, '0');
  return `${prefix}${nextNum}${suffix}`;
}
