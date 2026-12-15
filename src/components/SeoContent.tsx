import React, { useState } from 'react';
import { CheckCircle2, ChevronDown, Lock, Sparkles, Zap } from 'lucide-react';

const FAQS = [
  {
    q: 'Is InvoiceCraft really free with no watermarks or hidden limits?',
    a: 'Yes. You can create and download unlimited vector PDF invoices, estimates, and receipts completely free with zero watermarks and no sign-up wall.',
  },
  {
    q: 'Where is my business and client data stored? Is it secure?',
    a: 'Your invoice details, logos, and history stay 100% inside your own browser (localStorage). Nothing is uploaded to a remote database, making it privacy-first by design.',
  },
  {
    q: 'Can I bill clients in USD, EUR, GBP, or other currencies?',
    a: 'Yes! InvoiceCraft supports 16+ major global currencies including USD, EUR, GBP, CAD, AUD, JPY, KRW, SGD, CHF, and INR with automatic formatting.',
  },
  {
    q: 'What payment terms help freelancers get paid faster?',
    a: 'Research consistently shows that Net 14 or Net 15 invoices get paid significantly faster than Net 30. Adding explicit payment instructions (such as ACH, Wise, or PayPal details) right on the invoice also removes friction for accounts payable teams.',
  },
  {
    q: 'How do I reuse my details for next month’s invoice?',
    a: 'Click "Save My Info as Default" in Section 3 to store your sender info and bank instructions. You can also open the History drawer and click "Next #" on any past invoice to clone it with an auto-incremented invoice number.',
  },
];

export const SeoContent: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="no-print mx-auto mt-14 max-w-[1440px] px-4 pb-16 sm:px-6">
      {/* Value Props */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <Zap className="h-5 w-5" />
          </div>
          <h3 className="font-display mt-4 text-base font-bold text-slate-900">
            Client-Ready PDF in 30 Seconds
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-slate-600">
            Edit on the left and preview your exact A4 layout live on the right. Export a crisp,
            searchable vector PDF with one click — never a blurry screenshot.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <Lock className="h-5 w-5" />
          </div>
          <h3 className="font-display mt-4 text-base font-bold text-slate-900">
            100% Browser-Private Storage
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-slate-600">
            No account creation, no tracking of your revenue, and no server storage. Your drafts,
            logos, and invoice history stay strictly on your own device.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
            <Sparkles className="h-5 w-5" />
          </div>
          <h3 className="font-display mt-4 text-base font-bold text-slate-900">
            Built for Global Freelancers
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-slate-600">
            Switch seamlessly between Invoices, Estimates, and Receipts. Supports 16+ currencies,
            custom VAT/GST labels, deposits, and sequential numbering.
          </p>
        </div>
      </div>

      {/* Checklist + FAQ */}
      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Checklist */}
        <article className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 lg:col-span-5">
          <span className="text-[11px] font-bold tracking-widest text-indigo-600 uppercase">
            Best Practices
          </span>
          <h2 className="font-display mt-1 text-xl font-extrabold text-slate-900">
            Freelance Invoice Checklist
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-slate-600">
            Missing a single field can delay client approval by weeks. Make sure every invoice
            includes these 6 essentials:
          </p>

          <ul className="mt-5 space-y-3">
            {[
              'Unique sequential invoice number (e.g., INV-2026-001) for clean bookkeeping',
              'Clear issue date and explicit due date (Net 7 or Net 15 gets paid fastest)',
              'Full legal business name, billing email, and Tax ID / EIN / VAT if applicable',
              'Itemized deliverables with scope notes, quantity/hours, and agreed rates',
              'Transparent subtotal, discounts, taxes, and remaining balance due',
              'Exact payment instructions (ACH / IBAN / Wise / PayPal) so clients can pay immediately',
            ].map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </article>

        {/* FAQ Accordion */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 lg:col-span-7">
          <span className="text-[11px] font-bold tracking-widest text-indigo-600 uppercase">
            FAQ
          </span>
          <h2 className="font-display mt-1 text-xl font-extrabold text-slate-900">
            Frequently Asked Questions
          </h2>

          <div className="mt-5 divide-y divide-slate-100">
            {FAQS.map((item, idx) => {
              const open = openIdx === idx;
              return (
                <div key={item.q} className="py-3.5">
                  <button
                    type="button"
                    onClick={() => setOpenIdx(open ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-sm font-semibold text-slate-900">{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                        open ? 'rotate-180 text-indigo-600' : ''
                      }`}
                    />
                  </button>
                  {open && (
                    <p className="mt-2 pr-6 text-xs leading-relaxed text-slate-600">{item.a}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-14 border-t border-slate-200 pt-8 text-center text-xs text-slate-500">
        <p className="font-semibold text-slate-700">
          InvoiceCraft — Free Online Invoice Generator for Freelancers &amp; Consultants
        </p>
        <p className="mt-1.5">
          Privacy Notice: All invoice data is processed locally in your browser. Zero server uploads.
        </p>
        <p className="mt-2 text-[11px] text-slate-400">
          © {new Date().getFullYear()} InvoiceCraft. All rights reserved.
        </p>
      </footer>
    </section>
  );
};
