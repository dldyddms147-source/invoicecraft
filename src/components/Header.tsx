import React from 'react';
import {
  Download,
  FilePlus2,
  FileText,
  History,
  Printer,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

interface HeaderProps {
  historyCount: number;
  onGoHome: () => void;
  onOpenHistory: () => void;
  onLoadSample: () => void;
  onNewBlank: () => void;
  onPrint: () => void;
  onDownloadPdf: () => void;
  isGeneratingPdf: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  historyCount,
  onGoHome,
  onOpenHistory,
  onLoadSample,
  onNewBlank,
  onPrint,
  onDownloadPdf,
  isGeneratingPdf,
}) => {
  return (
    <header className="no-print sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Brand */}
        <a
          href="/"
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            e.preventDefault();
            onGoHome();
          }}
          className="flex items-center gap-3 text-left"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm shadow-indigo-600/25">
            <FileText className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-lg font-extrabold tracking-tight text-slate-900">
                InvoiceCraft
              </span>
              <span className="hidden items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-600/15 sm:inline-flex">
                <ShieldCheck className="h-3 w-3" />
                100% Free &amp; Private
              </span>
            </div>
            <p className="hidden text-xs text-slate-500 md:block">
              Instant vector PDF invoices · No sign-up · Saved locally in your browser
            </p>
          </div>
        </a>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onLoadSample}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 cursor-pointer"
            title="Load a sample freelance invoice"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-500" />
            <span className="hidden sm:inline">Sample</span>
          </button>

          <button
            type="button"
            onClick={onNewBlank}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 cursor-pointer"
            title="Start a blank invoice"
          >
            <FilePlus2 className="h-3.5 w-3.5 text-slate-500" />
            <span className="hidden sm:inline">New</span>
          </button>

          <button
            type="button"
            onClick={onOpenHistory}
            className="relative inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 cursor-pointer"
          >
            <History className="h-3.5 w-3.5 text-slate-500" />
            <span>History</span>
            {historyCount > 0 && (
              <span className="inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-indigo-100 px-1 text-[10px] font-bold text-indigo-700">
                {historyCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onPrint}
            className="hidden items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 sm:inline-flex cursor-pointer"
            title="Print or save via browser print dialog"
          >
            <Printer className="h-3.5 w-3.5 text-slate-500" />
            <span>Print</span>
          </button>

          <button
            type="button"
            onClick={onDownloadPdf}
            disabled={isGeneratingPdf}
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-sm shadow-indigo-600/25 transition hover:bg-indigo-700 active:scale-[0.99] disabled:opacity-60 cursor-pointer"
          >
            <Download className="h-4 w-4" />
            <span>{isGeneratingPdf ? 'Generating...' : 'Download PDF'}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
