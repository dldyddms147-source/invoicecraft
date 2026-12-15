import { InvoiceData, PartyInfo } from '../types/invoice';

export const ACCENT_COLORS = [
  { name: 'Indigo', value: '#4F46E5' },
  { name: 'Slate', value: '#0F172A' },
  { name: 'Emerald', value: '#059669' },
  { name: 'Blue', value: '#2563EB' },
  { name: 'Rose', value: '#E11D48' },
  { name: 'Amber', value: '#D97706' },
  { name: 'Teal', value: '#0D9488' },
];

export function formatDateISO(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDaysISO(baseIso: string, days: number): string {
  const parts = baseIso.split('-').map(Number);
  const date = parts.length === 3 ? new Date(parts[0], parts[1] - 1, parts[2]) : new Date();
  date.setDate(date.getDate() + days);
  return formatDateISO(date);
}

export function createId(): string {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
}

export function createSampleInvoice(): InvoiceData {
  const today = formatDateISO(new Date());
  const due = addDaysISO(today, 14);

  return {
    id: createId(),
    documentType: 'INVOICE',
    template: 'modern',
    accentColor: '#4F46E5',
    logoDataUrl: null,
    invoiceNumber: 'INV-2026-001',
    issueDate: today,
    dueDate: due,
    poNumber: 'PO-4821',
    currency: 'USD',
    from: {
      name: 'Alex Morgan Studio',
      email: 'alex@morganstudio.co',
      address: '440 Market St, Suite 300\nSan Francisco, CA 94111\nUnited States',
      taxId: 'EIN 84-3920194',
    },
    to: {
      name: 'Northstar Labs Inc.',
      email: 'accounts@northstarlabs.io',
      address: '1250 Broadway, 18th Floor\nNew York, NY 10001\nUnited States',
      taxId: '',
    },
    items: [
      {
        id: createId(),
        description: 'Product UI/UX Redesign (Landing & Dashboard)',
        details: 'Wireframes, interactive Figma prototype, and responsive design system tokens',
        quantity: 1,
        rate: 2400,
      },
      {
        id: createId(),
        description: 'Frontend React & Tailwind Implementation',
        details: 'Component library setup and accessibility review (16 hrs @ $95/hr)',
        quantity: 16,
        rate: 95,
      },
      {
        id: createId(),
        description: 'Performance & SEO Technical Audit',
        details: 'Core Web Vitals optimization and structured metadata setup',
        quantity: 1,
        rate: 450,
      },
    ],
    taxLabel: 'Tax',
    taxRate: 0,
    discountType: 'percent',
    discountValue: 5,
    shipping: 0,
    amountPaid: 0,
    notes: 'Thank you for your business! Please include the invoice number in your payment reference.',
    paymentInstructions:
      'Bank / Wise Transfer (ACH):\nAccount Name: Alex Morgan Studio LLC\nRouting: 026073150 · Account: 8392014451\nPayPal: paypal.me/alexmorganstudio',
    updatedAt: new Date().toISOString(),
  };
}

export function createBlankInvoice(savedProfile?: {
  from: PartyInfo;
  logoDataUrl: string | null;
  paymentInstructions: string;
  currency: string;
  accentColor: string;
}): InvoiceData {
  const today = formatDateISO(new Date());
  const due = addDaysISO(today, 14);

  return {
    id: createId(),
    documentType: 'INVOICE',
    template: 'modern',
    accentColor: savedProfile?.accentColor ?? '#4F46E5',
    logoDataUrl: savedProfile?.logoDataUrl ?? null,
    invoiceNumber: 'INV-001',
    issueDate: today,
    dueDate: due,
    poNumber: '',
    currency: savedProfile?.currency ?? 'USD',
    from: savedProfile?.from ?? {
      name: '',
      email: '',
      address: '',
      taxId: '',
    },
    to: {
      name: '',
      email: '',
      address: '',
      taxId: '',
    },
    items: [
      {
        id: createId(),
        description: '',
        details: '',
        quantity: 1,
        rate: 0,
      },
    ],
    taxLabel: 'Tax',
    taxRate: 0,
    discountType: 'percent',
    discountValue: 0,
    shipping: 0,
    amountPaid: 0,
    notes: 'Thank you for your business!',
    paymentInstructions: savedProfile?.paymentInstructions ?? '',
    updatedAt: new Date().toISOString(),
  };
}
