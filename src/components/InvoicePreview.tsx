import React from 'react';
import { InvoiceData } from '../types/invoice';
import { calculateTotals, formatDisplayDate, formatMoney } from '../utils/calculations';

interface InvoicePreviewProps {
  invoice: InvoiceData;
}

export const InvoicePreview: React.FC<InvoicePreviewProps> = ({ invoice }) => {
  const totals = calculateTotals(invoice);
  const accent = invoice.accentColor || '#4F46E5';
  const money = (val: number) => formatMoney(val, invoice.currency, false);

  const isModern = invoice.template === 'modern';
  const isClassic = invoice.template === 'classic';
  const isMinimal = invoice.template === 'minimal';

  return (
    <div className="invoice-paper mx-auto w-full max-w-[794px] overflow-hidden rounded-xl border border-slate-200/90 bg-white text-slate-800">
      {/* Top Accent Strip for Modern */}
      {isModern && <div className="h-2.5 w-full" style={{ backgroundColor: accent }} />}

      {/* Classic Double Header Banner */}
      <div
        className={`px-7 py-7 sm:px-10 sm:py-9 ${
          isClassic ? 'border-b-2 border-slate-900 bg-slate-50/70' : ''
        }`}
      >
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
          {/* Sender Logo & Name */}
          <div className="max-w-[56%] space-y-2.5">
            {invoice.logoDataUrl && (
              <img
                src={invoice.logoDataUrl}
                alt="Business Logo"
                className="max-h-14 max-w-[180px] object-contain"
              />
            )}
            <div>
              <h2 className="font-display text-lg font-bold tracking-tight text-slate-900">
                {invoice.from.name || 'Your Business Name'}
              </h2>
              {invoice.from.email && (
                <p className="text-xs text-slate-500">{invoice.from.email}</p>
              )}
              {invoice.from.address && (
                <p className="mt-1 whitespace-pre-line text-xs leading-relaxed text-slate-500">
                  {invoice.from.address}
                </p>
              )}
              {invoice.from.taxId && (
                <p className="mt-1 text-[11px] font-medium text-slate-500">
                  Tax ID: {invoice.from.taxId}
                </p>
              )}
            </div>
          </div>

          {/* Document Title & Meta */}
          <div className="text-left sm:text-right">
            <div
              className={`font-display text-3xl font-extrabold tracking-tight ${
                isMinimal ? 'text-slate-900' : ''
              }`}
              style={!isMinimal ? { color: isClassic ? '#0F172A' : accent } : undefined}
            >
              {invoice.documentType}
            </div>
            <p className="mt-1 text-sm font-semibold text-slate-600">
              # {invoice.invoiceNumber || 'INV-001'}
            </p>

            {/* Balance Due Callout Badge (Modern) */}
            {isModern && (
              <div
                className="mt-4 inline-flex flex-col rounded-lg px-4 py-2 text-left sm:text-right"
                style={{ backgroundColor: `${accent}12`, border: `1px solid ${accent}25` }}
              >
                <span className="text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
                  {invoice.documentType === 'RECEIPT' ? 'Total Paid' : 'Balance Due'}
                </span>
                <span className="font-display text-xl font-extrabold" style={{ color: accent }}>
                  {money(invoice.documentType === 'RECEIPT' ? totals.total : totals.balanceDue)}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Minimal Divider */}
        {isMinimal && <div className="mt-7 h-px w-full bg-slate-200" />}

        {/* Bill To & Dates Grid */}
        <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <p
              className="text-[10px] font-bold tracking-widest uppercase"
              style={{ color: isClassic ? '#475569' : accent }}
            >
              Bill To
            </p>
            <p className="mt-1.5 text-sm font-bold text-slate-900">
              {invoice.to.name || 'Client Name / Company'}
            </p>
            {invoice.to.email && <p className="text-xs text-slate-500">{invoice.to.email}</p>}
            {invoice.to.address && (
              <p className="mt-1 whitespace-pre-line text-xs leading-relaxed text-slate-500">
                {invoice.to.address}
              </p>
            )}
            {invoice.to.taxId && (
              <p className="mt-1 text-[11px] font-medium text-slate-500">
                Tax ID: {invoice.to.taxId}
              </p>
            )}
          </div>

          <div
            className={`space-y-1.5 text-xs sm:justify-self-end sm:min-w-[210px] ${
              isClassic ? 'rounded-md border border-slate-200 bg-white p-3.5' : ''
            }`}
          >
            <div className="flex justify-between gap-4">
              <span className="text-slate-500">Issue Date</span>
              <span className="font-semibold text-slate-900">
                {formatDisplayDate(invoice.issueDate)}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-slate-500">Due Date</span>
              <span className="font-semibold text-slate-900">
                {formatDisplayDate(invoice.dueDate)}
              </span>
            </div>
            {invoice.poNumber && (
              <div className="flex justify-between gap-4">
                <span className="text-slate-500">PO Number</span>
                <span className="font-semibold text-slate-900">{invoice.poNumber}</span>
              </div>
            )}
            <div className="flex justify-between gap-4">
              <span className="text-slate-500">Currency</span>
              <span className="font-semibold text-slate-900">{invoice.currency}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Items Table */}
      <div className="px-7 pb-8 sm:px-10 sm:pb-10">
        <div className={`overflow-x-auto ${isClassic ? 'mt-6' : 'mt-1'}`}>
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr
                className={
                  isModern
                    ? 'text-white'
                    : isClassic
                    ? 'border-y-2 border-slate-900 bg-slate-100 text-slate-900'
                    : 'border-b border-slate-300 text-slate-500'
                }
                style={isModern ? { backgroundColor: accent } : undefined}
              >
                <th className={`py-2.5 font-semibold ${isModern ? 'rounded-l-md pl-3.5' : 'pl-2'}`}>
                  Description
                </th>
                <th className="w-16 py-2.5 text-right font-semibold">Qty</th>
                <th className="w-24 py-2.5 text-right font-semibold">Rate</th>
                <th
                  className={`w-28 py-2.5 text-right font-semibold ${
                    isModern ? 'rounded-r-md pr-3.5' : 'pr-2'
                  }`}
                >
                  Amount
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {invoice.items.map((item, idx) => {
                const lineAmount = Math.max(0, item.quantity || 0) * Math.max(0, item.rate || 0);
                return (
                  <tr
                    key={item.id}
                    className={isClassic && idx % 2 === 1 ? 'bg-slate-50/60' : undefined}
                  >
                    <td className="py-3.5 pl-2 pr-4 align-top">
                      <p className="font-semibold text-slate-900">
                        {item.description || (
                          <span className="font-normal italic text-slate-400">
                            Line item description
                          </span>
                        )}
                      </p>
                      {item.details && (
                        <p className="mt-0.5 whitespace-pre-line text-[11px] leading-relaxed text-slate-500">
                          {item.details}
                        </p>
                      )}
                    </td>
                    <td className="py-3.5 text-right align-top tabular-nums text-slate-700">
                      {item.quantity}
                    </td>
                    <td className="py-3.5 text-right align-top tabular-nums text-slate-700">
                      {money(item.rate)}
                    </td>
                    <td className="py-3.5 pr-2 text-right align-top font-semibold tabular-nums text-slate-900">
                      {money(lineAmount)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Summary Section */}
        <div className="mt-6 flex justify-end">
          <div className="w-full max-w-[290px] space-y-2 text-xs">
            <div className="flex justify-between text-slate-600">
              <span>Subtotal</span>
              <span className="font-medium tabular-nums text-slate-900">
                {money(totals.subtotal)}
              </span>
            </div>

            {totals.discountAmount > 0 && (
              <div className="flex justify-between text-slate-600">
                <span>
                  Discount
                  {invoice.discountType === 'percent' ? ` (${invoice.discountValue}%)` : ''}
                </span>
                <span className="font-medium tabular-nums text-emerald-700">
                  -{money(totals.discountAmount)}
                </span>
              </div>
            )}

            {invoice.taxRate > 0 && (
              <div className="flex justify-between text-slate-600">
                <span>
                  {invoice.taxLabel || 'Tax'} ({invoice.taxRate}%)
                </span>
                <span className="font-medium tabular-nums text-slate-900">
                  {money(totals.taxAmount)}
                </span>
              </div>
            )}

            {totals.shippingAmount > 0 && (
              <div className="flex justify-between text-slate-600">
                <span>Shipping / Fee</span>
                <span className="font-medium tabular-nums text-slate-900">
                  {money(totals.shippingAmount)}
                </span>
              </div>
            )}

            <div className="my-2 h-px bg-slate-200" />

            <div className="flex items-center justify-between text-sm font-bold text-slate-900">
              <span>Total</span>
              <span className="tabular-nums">{money(totals.total)}</span>
            </div>

            {totals.amountPaid > 0 && (
              <>
                <div className="flex justify-between text-slate-600">
                  <span>Amount Paid</span>
                  <span className="font-medium tabular-nums text-slate-700">
                    -{money(totals.amountPaid)}
                  </span>
                </div>
                <div
                  className="mt-2 flex items-center justify-between rounded-lg px-3 py-2 text-sm font-extrabold"
                  style={{
                    backgroundColor: isMinimal ? '#F8FAFC' : `${accent}14`,
                    color: isMinimal ? '#0F172A' : accent,
                  }}
                >
                  <span>Balance Due</span>
                  <span className="tabular-nums">{money(totals.balanceDue)}</span>
                </div>
              </>
            )}

            {totals.amountPaid === 0 && !isModern && (
              <div
                className="mt-2 flex items-center justify-between rounded-lg px-3 py-2 text-sm font-extrabold"
                style={{
                  backgroundColor: isClassic ? '#0F172A' : '#F8FAFC',
                  color: isClassic ? '#FFFFFF' : '#0F172A',
                }}
              >
                <span>{invoice.documentType === 'RECEIPT' ? 'Total Paid' : 'Balance Due'}</span>
                <span className="tabular-nums">{money(totals.balanceDue)}</span>
              </div>
            )}
          </div>
        </div>

        {/* Footer Notes & Payment Instructions */}
        {(invoice.paymentInstructions || invoice.notes) && (
          <div className="mt-10 grid grid-cols-1 gap-6 border-t border-slate-200 pt-6 sm:grid-cols-2">
            {invoice.paymentInstructions && (
              <div>
                <p
                  className="text-[10px] font-bold tracking-widest uppercase"
                  style={{ color: isClassic ? '#334155' : accent }}
                >
                  Payment Instructions
                </p>
                <p className="mt-1.5 whitespace-pre-line text-xs leading-relaxed text-slate-600">
                  {invoice.paymentInstructions}
                </p>
              </div>
            )}
            {invoice.notes && (
              <div>
                <p
                  className="text-[10px] font-bold tracking-widest uppercase"
                  style={{ color: isClassic ? '#334155' : accent }}
                >
                  Notes &amp; Terms
                </p>
                <p className="mt-1.5 whitespace-pre-line text-xs leading-relaxed text-slate-600">
                  {invoice.notes}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
