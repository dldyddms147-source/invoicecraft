import { InvoiceData, PartyInfo, SavedInvoiceRecord } from '../types/invoice';
import { calculateTotals } from './calculations';

const DRAFT_KEY = 'invoicecraft_draft_v1';
const HISTORY_KEY = 'invoicecraft_history_v1';
const PROFILE_KEY = 'invoicecraft_profile_v1';

export interface SavedBusinessProfile {
  from: PartyInfo;
  logoDataUrl: string | null;
  paymentInstructions: string;
  currency: string;
  accentColor: string;
}

export function loadDraft(): InvoiceData | null {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as InvoiceData;
    if (!parsed || !Array.isArray(parsed.items)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function saveDraft(invoice: InvoiceData): void {
  try {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(invoice));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadHistory(): SavedInvoiceRecord[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveToHistory(invoice: InvoiceData): SavedInvoiceRecord[] {
  const existing = loadHistory();
  const totals = calculateTotals(invoice);
  const record: SavedInvoiceRecord = {
    id: invoice.id,
    savedAt: new Date().toISOString(),
    total: totals.total,
    data: { ...invoice, updatedAt: new Date().toISOString() },
  };
  const filtered = existing.filter((item) => item.id !== invoice.id);
  const updated = [record, ...filtered].slice(0, 50);
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
  } catch {
    // Ignore quota errors
  }
  return updated;
}

export function deleteFromHistory(id: string): SavedInvoiceRecord[] {
  const updated = loadHistory().filter((item) => item.id !== id);
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
  } catch {
    // Ignore quota errors
  }
  return updated;
}

export function loadBusinessProfile(): SavedBusinessProfile | null {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as SavedBusinessProfile;
  } catch {
    return null;
  }
}

export function saveBusinessProfile(invoice: InvoiceData): void {
  const profile: SavedBusinessProfile = {
    from: invoice.from,
    logoDataUrl: invoice.logoDataUrl,
    paymentInstructions: invoice.paymentInstructions,
    currency: invoice.currency,
    accentColor: invoice.accentColor,
  };
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore quota errors
  }
}

export function exportInvoiceJson(invoice: InvoiceData): void {
  const blob = new Blob([JSON.stringify(invoice, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const safeNum = (invoice.invoiceNumber || 'invoice').replace(/[^a-zA-Z0-9-_]/g, '_');
  a.href = url;
  a.download = `${safeNum}.invoicecraft.json`;
  a.click();
  URL.revokeObjectURL(url);
}
