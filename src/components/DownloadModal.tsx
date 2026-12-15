import React from 'react';
import { CheckCircle2, Coffee, CopyPlus, ExternalLink, Globe2, X } from 'lucide-react';
import { MONETIZATION_CONFIG } from '../config/monetization';

interface DownloadModalProps {
  isOpen: boolean;
  invoiceNumber: string;
  onClose: () => void;
  onDuplicateForNext: () => void;
}

export const DownloadModal: React.FC<DownloadModalProps> = ({
  isOpen,
  invoiceNumber,
  onClose,
  onDuplicateForNext,
}) => {
  if (!isOpen) return null;

  const primaryAffiliate = MONETIZATION_CONFIG.affiliates[0];

  return (
    <div className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[2px]">
      <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div>
            <h3 className="font-display text-base font-bold text-slate-900">
              Invoice PDF Downloaded!
            </h3>
            <p className="text-xs text-slate-500">
              <span className="font-semibold text-slate-700">{invoiceNumber || 'Invoice'}</span> was
              also saved to your local History.
            </p>
          </div>
        </div>

        {/* High-value Affiliate Partner Card */}
        {primaryAffiliate && (
          <div className="mt-5 rounded-xl border border-indigo-100 bg-gradient-to-br from-indigo-50/80 to-sky-50/70 p-4">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-white">
                <Globe2 className="h-4 w-4" />
              </div>
              <div>
                <span className="inline-block rounded bg-indigo-100 px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-indigo-700 uppercase">
                  Freelancer Tip
                </span>
                <h4 className="mt-1 text-xs font-bold text-slate-900">
                  Invoicing international clients? Save up to 5x on FX fees
                </h4>
                <p className="mt-1 text-[11px] leading-relaxed text-slate-600">
                  Receive USD, EUR, and GBP like a local with {primaryAffiliate.name} instead of
                  losing 3–5% to traditional bank wire spreads.
                </p>
                <a
                  href={primaryAffiliate.url}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-indigo-700 hover:text-indigo-900"
                >
                  {primaryAffiliate.cta}
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Optional Day-1 Tip Jar */}
        {MONETIZATION_CONFIG.tipJar.enabled && (
          <a
            href={MONETIZATION_CONFIG.tipJar.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex items-center justify-center gap-2 rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-2 text-xs font-semibold text-amber-900 transition hover:bg-amber-100/70"
          >
            <Coffee className="h-3.5 w-3.5 text-amber-600" />
            Saved you time? {MONETIZATION_CONFIG.tipJar.label}
          </a>
        )}

        <div className="mt-5 flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              onDuplicateForNext();
              onClose();
            }}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 cursor-pointer"
          >
            <CopyPlus className="h-4 w-4 text-indigo-600" />
            Prepare Next Invoice #
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-800 cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
