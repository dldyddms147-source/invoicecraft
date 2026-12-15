export type DocumentType = 'INVOICE' | 'ESTIMATE' | 'RECEIPT';

export type TemplateId = 'minimal' | 'modern' | 'classic';

export type DiscountType = 'percent' | 'fixed';

export interface LineItem {
  id: string;
  description: string;
  details: string;
  quantity: number;
  rate: number;
}

export interface PartyInfo {
  name: string;
  email: string;
  address: string;
  taxId: string;
}

export interface InvoiceData {
  id: string;
  documentType: DocumentType;
  template: TemplateId;
  accentColor: string;
  logoDataUrl: string | null;
  invoiceNumber: string;
  issueDate: string;
  dueDate: string;
  poNumber: string;
  currency: string;
  from: PartyInfo;
  to: PartyInfo;
  items: LineItem[];
  taxLabel: string;
  taxRate: number;
  discountType: DiscountType;
  discountValue: number;
  shipping: number;
  amountPaid: number;
  notes: string;
  paymentInstructions: string;
  updatedAt: string;
}

export interface SavedInvoiceRecord {
  id: string;
  savedAt: string;
  total: number;
  data: InvoiceData;
}

export interface InvoiceTotals {
  subtotal: number;
  discountAmount: number;
  taxableSubtotal: number;
  taxAmount: number;
  shippingAmount: number;
  total: number;
  amountPaid: number;
  balanceDue: number;
}

export interface CurrencyConfig {
  code: string;
  symbol: string;
  name: string;
  decimals: number;
  pdfSymbol: string;
}
