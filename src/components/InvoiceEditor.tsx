import React, { useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  BookmarkCheck,
  Copy,
  ImagePlus,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { CURRENCIES } from '../data/currencies';
import { ACCENT_COLORS, addDaysISO, createId } from '../data/defaults';
import { DocumentType, InvoiceData, LineItem, TemplateId } from '../types/invoice';
import { calculateTotals, formatMoney } from '../utils/calculations';

interface InvoiceEditorProps {
  invoice: InvoiceData;
  onChange: (updated: InvoiceData) => void;
  onSaveProfile: () => void;
  profileSavedFlash: boolean;
}

const DOC_TYPES: { value: DocumentType; label: string }[] = [
  { value: 'INVOICE', label: 'Invoice' },
  { value: 'ESTIMATE', label: 'Estimate' },
  { value: 'RECEIPT', label: 'Receipt' },
];

const TEMPLATES: { id: TemplateId; label: string; desc: string }[] = [
  { id: 'modern', label: 'Modern', desc: 'Accent bar & badge' },
  { id: 'minimal', label: 'Minimal', desc: 'Clean Swiss type' },
  { id: 'classic', label: 'Classic', desc: 'Structured ledger' },
];

const DUE_PRESETS = [
  { label: 'On Receipt', days: 0 },
  { label: 'Net 7', days: 7 },
  { label: 'Net 15', days: 15 },
  { label: 'Net 30', days: 30 },
  { label: 'Net 60', days: 60 },
];

export const InvoiceEditor: React.FC<InvoiceEditorProps> = ({
  invoice,
  onChange,
  onSaveProfile,
  profileSavedFlash,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [logoError, setLogoError] = useState<string | null>(null);
  const totals = calculateTotals(invoice);

  const patch = (fields: Partial<InvoiceData>) => {
    onChange({ ...invoice, ...fields, updatedAt: new Date().toISOString() });
  };

  const handleLogoFile = (file: File | undefined) => {
    setLogoError(null);
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setLogoError('Please upload a PNG, JPG, or WebP image.');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setLogoError('Logo must be under 2 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        patch({ logoDataUrl: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  const updateItem = (id: string, fields: Partial<LineItem>) => {
    patch({
      items: invoice.items.map((it) => (it.id === id ? { ...it, ...fields } : it)),
    });
  };

  const addItem = () => {
    patch({
      items: [
        ...invoice.items,
        { id: createId(), description: '', details: '', quantity: 1, rate: 0 },
      ],
    });
  };

  const duplicateItem = (item: LineItem) => {
    const idx = invoice.items.findIndex((i) => i.id === item.id);
    const clone = { ...item, id: createId() };
    const next = [...invoice.items];
    next.splice(idx + 1, 0, clone);
    patch({ items: next });
  };

  const removeItem = (id: string) => {
    if (invoice.items.length <= 1) {
      patch({
        items: [{ id: createId(), description: '', details: '', quantity: 1, rate: 0 }],
      });
      return;
    }
    patch({ items: invoice.items.filter((i) => i.id !== id) });
  };

  const moveItem = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= invoice.items.length) return;
    const next = [...invoice.items];
    [next[index], next[target]] = [next[target], next[index]];
    patch({ items: next });
  };

  return (
    <div className="space-y-5">
      {/* Card 1: Document Style & Branding */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-sm font-bold text-slate-900">1. Branding &amp; Layout</h2>
          <div className="inline-flex rounded-lg bg-slate-100 p-0.5">
            {DOC_TYPES.map((dt) => (
              <button
                key={dt.value}
                type="button"
                onClick={() => patch({ documentType: dt.value })}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold transition cursor-pointer ${
                  invoice.documentType === dt.value
                    ? 'bg-white text-indigo-600 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {dt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Templates */}
        <div className="grid grid-cols-3 gap-2.5">
          {TEMPLATES.map((tpl) => {
            const active = invoice.template === tpl.id;
            return (
              <button
                key={tpl.id}
                type="button"
                onClick={() => patch({ template: tpl.id })}
                className={`rounded-xl border p-2.5 text-left transition cursor-pointer ${
                  active
                    ? 'border-indigo-600 bg-indigo-50/50 ring-1 ring-indigo-600'
                    : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <div className="text-xs font-bold text-slate-900">{tpl.label}</div>
                <div className="mt-0.5 text-[11px] text-slate-500">{tpl.desc}</div>
              </button>
            );
          })}
        </div>

        {/* Accent Color, Currency & Logo */}
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-slate-700">Accent Color</label>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              {ACCENT_COLORS.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  onClick={() => patch({ accentColor: c.value })}
                  aria-label={c.name}
                  title={c.name}
                  className={`h-6 w-6 rounded-full transition cursor-pointer ${
                    invoice.accentColor === c.value
                      ? 'scale-110 ring-2 ring-slate-900 ring-offset-2'
                      : 'hover:scale-105'
                  }`}
                  style={{ backgroundColor: c.value }}
                />
              ))}
              <label
                className="relative flex h-6 w-6 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-dashed border-slate-400 text-[10px] font-bold text-slate-600 hover:border-slate-600"
                title="Custom hex color"
              >
                +
                <input
                  type="color"
                  value={invoice.accentColor}
                  onChange={(e) => patch({ accentColor: e.target.value })}
                  className="absolute inset-0 cursor-pointer opacity-0"
                />
              </label>
            </div>
          </div>

          <div>
            <label htmlFor="currency-select" className="block text-xs font-semibold text-slate-700">
              Currency
            </label>
            <select
              id="currency-select"
              value={invoice.currency}
              onChange={(e) => patch({ currency: e.target.value })}
              className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
            >
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code} ({c.symbol.trim()}) — {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Logo Upload */}
        <div className="mt-4">
          <label className="block text-xs font-semibold text-slate-700">
            Business Logo <span className="font-normal text-slate-400">(optional)</span>
          </label>
          <div className="mt-1.5 flex items-center gap-3">
            {invoice.logoDataUrl ? (
              <div className="relative flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
                <img
                  src={invoice.logoDataUrl}
                  alt="Uploaded logo"
                  className="h-9 max-w-[120px] object-contain"
                />
                <button
                  type="button"
                  onClick={() => patch({ logoDataUrl: null })}
                  className="rounded-md p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-700 cursor-pointer"
                  title="Remove logo"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 px-4 py-2.5 text-xs font-medium text-slate-600 transition hover:border-indigo-400 hover:bg-indigo-50/40 hover:text-indigo-700 cursor-pointer"
              >
                <ImagePlus className="h-4 w-4" />
                Upload PNG / JPG logo (stays in browser)
              </button>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="hidden"
              onChange={(e) => {
                handleLogoFile(e.target.files?.[0]);
                e.target.value = '';
              }}
            />
          </div>
          {logoError && <p className="mt-1 text-xs text-rose-600">{logoError}</p>}
        </div>
      </section>

      {/* Card 2: Invoice Metadata */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
        <h2 className="font-display mb-4 text-sm font-bold text-slate-900">2. Invoice Details</h2>
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-slate-700">Invoice Number</label>
            <input
              type="text"
              value={invoice.invoiceNumber}
              onChange={(e) => patch({ invoiceNumber: e.target.value })}
              placeholder="INV-2026-001"
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700">
              PO Number <span className="font-normal text-slate-400">(optional)</span>
            </label>
            <input
              type="text"
              value={invoice.poNumber}
              onChange={(e) => patch({ poNumber: e.target.value })}
              placeholder="PO-1042"
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700">Issue Date</label>
            <input
              type="date"
              value={invoice.issueDate}
              onChange={(e) => patch({ issueDate: e.target.value })}
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700">Due Date</label>
            <input
              type="date"
              value={invoice.dueDate}
              onChange={(e) => patch({ dueDate: e.target.value })}
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
            />
          </div>
        </div>

        {/* Quick Due Date Presets */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-[11px] font-medium text-slate-400">Quick due:</span>
          {DUE_PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => patch({ dueDate: addDaysISO(invoice.issueDate, p.days) })}
              className="rounded-md bg-slate-100 px-2 py-1 text-[11px] font-medium text-slate-600 transition hover:bg-indigo-100 hover:text-indigo-700 cursor-pointer"
            >
              {p.label}
            </button>
          ))}
        </div>
      </section>

      {/* Card 3: From & Bill To */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-sm font-bold text-slate-900">3. From &amp; Bill To</h2>
          <button
            type="button"
            onClick={onSaveProfile}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
              profileSavedFlash
                ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-500/30'
                : 'bg-slate-100 text-slate-700 hover:bg-indigo-50 hover:text-indigo-700'
            }`}
            title="Remember your sender info & payment details for future invoices"
          >
            <BookmarkCheck className="h-3.5 w-3.5" />
            {profileSavedFlash ? 'Saved as My Default!' : 'Save My Info as Default'}
          </button>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {/* Sender */}
          <div className="space-y-2.5">
            <p className="text-[11px] font-bold tracking-wider text-indigo-600 uppercase">
              From (You)
            </p>
            <input
              type="text"
              value={invoice.from.name}
              onChange={(e) => patch({ from: { ...invoice.from, name: e.target.value } })}
              placeholder="Your Name or Studio LLC"
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
            />
            <input
              type="email"
              value={invoice.from.email}
              onChange={(e) => patch({ from: { ...invoice.from, email: e.target.value } })}
              placeholder="you@domain.com"
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
            />
            <textarea
              rows={3}
              value={invoice.from.address}
              onChange={(e) => patch({ from: { ...invoice.from, address: e.target.value } })}
              placeholder="Street address, City, Postal Code, Country"
              className="w-full resize-none rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
            />
            <input
              type="text"
              value={invoice.from.taxId}
              onChange={(e) => patch({ from: { ...invoice.from, taxId: e.target.value } })}
              placeholder="Tax ID / VAT / EIN (optional)"
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
            />
          </div>

          {/* Client */}
          <div className="space-y-2.5">
            <p className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
              Bill To (Client)
            </p>
            <input
              type="text"
              value={invoice.to.name}
              onChange={(e) => patch({ to: { ...invoice.to, name: e.target.value } })}
              placeholder="Client Name or Company"
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
            />
            <input
              type="email"
              value={invoice.to.email}
              onChange={(e) => patch({ to: { ...invoice.to, email: e.target.value } })}
              placeholder="billing@client.com"
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
            />
            <textarea
              rows={3}
              value={invoice.to.address}
              onChange={(e) => patch({ to: { ...invoice.to, address: e.target.value } })}
              placeholder="Client billing address"
              className="w-full resize-none rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
            />
            <input
              type="text"
              value={invoice.to.taxId}
              onChange={(e) => patch({ to: { ...invoice.to, taxId: e.target.value } })}
              placeholder="Client Tax / VAT ID (optional)"
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Card 4: Line Items */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-sm font-bold text-slate-900">4. Line Items</h2>
          <span className="text-xs font-medium text-slate-500">
            {invoice.items.length} {invoice.items.length === 1 ? 'item' : 'items'}
          </span>
        </div>

        <div className="space-y-3">
          {invoice.items.map((item, idx) => {
            const lineTotal = Math.max(0, item.quantity || 0) * Math.max(0, item.rate || 0);
            return (
              <div
                key={item.id}
                className="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 transition focus-within:border-indigo-300 focus-within:bg-white"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 space-y-2">
                    <input
                      type="text"
                      value={item.description}
                      onChange={(e) => updateItem(item.id, { description: e.target.value })}
                      placeholder="Service or product title (e.g., Website Design)"
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
                    />
                    <input
                      type="text"
                      value={item.details}
                      onChange={(e) => updateItem(item.id, { details: e.target.value })}
                      placeholder="Optional details / scope / hours breakdown"
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[11px] text-slate-600 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
                    />
                  </div>

                  {/* Row Actions */}
                  <div className="flex flex-col gap-1">
                    <button
                      type="button"
                      onClick={() => moveItem(idx, -1)}
                      disabled={idx === 0}
                      className="rounded p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-700 disabled:opacity-30 cursor-pointer"
                      title="Move up"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveItem(idx, 1)}
                      disabled={idx === invoice.items.length - 1}
                      className="rounded p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-700 disabled:opacity-30 cursor-pointer"
                      title="Move down"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2">
                    <div className="w-20">
                      <label className="block text-[10px] font-semibold text-slate-500 uppercase">
                        Qty
                      </label>
                      <input
                        type="number"
                        min="0"
                        step="any"
                        value={item.quantity}
                        onChange={(e) =>
                          updateItem(item.id, { quantity: parseFloat(e.target.value) || 0 })
                        }
                        className="mt-0.5 w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs tabular-nums text-slate-900 focus:border-indigo-500 focus:outline-none"
                      />
                    </div>
                    <div className="w-28">
                      <label className="block text-[10px] font-semibold text-slate-500 uppercase">
                        Rate ({invoice.currency})
                      </label>
                      <input
                        type="number"
                        min="0"
                        step="any"
                        value={item.rate}
                        onChange={(e) =>
                          updateItem(item.id, { rate: parseFloat(e.target.value) || 0 })
                        }
                        className="mt-0.5 w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs tabular-nums text-slate-900 focus:border-indigo-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="text-right">
                      <span className="block text-[10px] font-semibold text-slate-400 uppercase">
                        Amount
                      </span>
                      <span className="text-xs font-bold tabular-nums text-slate-900">
                        {formatMoney(lineTotal, invoice.currency)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => duplicateItem(item)}
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-200 hover:text-slate-700 cursor-pointer"
                      title="Duplicate item"
                    >
                      <Copy className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-100 hover:text-rose-600 cursor-pointer"
                      title="Delete item"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={addItem}
          className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-indigo-300 bg-indigo-50/40 py-2.5 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-50 cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          Add Line Item
        </button>
      </section>

      {/* Card 5: Tax, Discount & Payment Adjustments */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
        <h2 className="font-display mb-4 text-sm font-bold text-slate-900">
          5. Tax, Discounts &amp; Totals
        </h2>
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Tax / VAT Label &amp; Rate (%)
            </label>
            <div className="mt-1 flex gap-2">
              <input
                type="text"
                value={invoice.taxLabel}
                onChange={(e) => patch({ taxLabel: e.target.value })}
                placeholder="Tax / VAT / GST"
                className="w-28 rounded-lg border border-slate-200 px-2.5 py-2 text-xs text-slate-900 focus:border-indigo-500 focus:outline-none"
              />
              <div className="relative flex-1">
                <input
                  type="number"
                  min="0"
                  max="100"
                  step="any"
                  value={invoice.taxRate}
                  onChange={(e) => patch({ taxRate: parseFloat(e.target.value) || 0 })}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 pr-7 text-xs tabular-nums text-slate-900 focus:border-indigo-500 focus:outline-none"
                />
                <span className="pointer-events-none absolute top-2 right-2.5 text-xs text-slate-400">
                  %
                </span>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700">Discount</label>
            <div className="mt-1 flex gap-2">
              <select
                value={invoice.discountType}
                onChange={(e) =>
                  patch({ discountType: e.target.value as 'percent' | 'fixed' })
                }
                className="w-24 rounded-lg border border-slate-200 bg-white px-2 py-2 text-xs font-medium text-slate-900 focus:border-indigo-500 focus:outline-none"
              >
                <option value="percent">% Off</option>
                <option value="fixed">Fixed</option>
              </select>
              <input
                type="number"
                min="0"
                step="any"
                value={invoice.discountValue}
                onChange={(e) => patch({ discountValue: parseFloat(e.target.value) || 0 })}
                className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-xs tabular-nums text-slate-900 focus:border-indigo-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Shipping / Additional Fee
            </label>
            <input
              type="number"
              min="0"
              step="any"
              value={invoice.shipping}
              onChange={(e) => patch({ shipping: parseFloat(e.target.value) || 0 })}
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-xs tabular-nums text-slate-900 focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Amount Already Paid (Deposit)
            </label>
            <input
              type="number"
              min="0"
              step="any"
              value={invoice.amountPaid}
              onChange={(e) => patch({ amountPaid: parseFloat(e.target.value) || 0 })}
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-xs tabular-nums text-slate-900 focus:border-indigo-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Live Totals Strip */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-900 px-4 py-3 text-white">
          <div className="text-xs text-slate-300">
            Subtotal {formatMoney(totals.subtotal, invoice.currency)}
            {totals.discountAmount > 0 && ` · Disc -${formatMoney(totals.discountAmount, invoice.currency)}`}
            {totals.taxAmount > 0 && ` · Tax +${formatMoney(totals.taxAmount, invoice.currency)}`}
          </div>
          <div className="text-right">
            <span className="mr-2 text-[11px] font-medium text-slate-400 uppercase">
              Balance Due
            </span>
            <span className="font-display text-base font-extrabold tabular-nums">
              {formatMoney(totals.balanceDue, invoice.currency)}
            </span>
          </div>
        </div>
      </section>

      {/* Card 6: Payment Instructions & Notes */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
        <h2 className="font-display mb-4 text-sm font-bold text-slate-900">
          6. Payment Instructions &amp; Notes
        </h2>
        <div className="space-y-3.5">
          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Payment Instructions (Bank, Wise, PayPal, Stripe link)
            </label>
            <textarea
              rows={3}
              value={invoice.paymentInstructions}
              onChange={(e) => patch({ paymentInstructions: e.target.value })}
              placeholder="e.g. Wise / ACH Bank Transfer: Account Name, Routing #, Account #..."
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700">Notes &amp; Terms</label>
            <textarea
              rows={2}
              value={invoice.notes}
              onChange={(e) => patch({ notes: e.target.value })}
              placeholder="Thank you for your business! Late payments may incur a 1.5% monthly fee."
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
