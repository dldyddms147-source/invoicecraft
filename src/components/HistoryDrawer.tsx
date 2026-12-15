import React, { useRef } from 'react';
import {
  CopyPlus,
  Download,
  FileJson,
  FolderOpen,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { InvoiceData, SavedInvoiceRecord } from '../types/invoice';
import { formatDisplayDate, formatMoney } from '../utils/calculations';
import { exportInvoiceJson } from '../utils/storage';

interface HistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  history: SavedInvoiceRecord[];
  currentInvoice: InvoiceData;
  onSaveCurrent: () => void;
  onLoadRecord: (record: SavedInvoiceRecord) => void;
  onDuplicateNext: (record: SavedInvoiceRecord) => void;
  onDeleteRecord: (id: string) => void;
  onImportJson: (invoice: InvoiceData) => void;
}

export const HistoryDrawer: React.FC<HistoryDrawerProps> = ({
  isOpen,
  onClose,
  history,
  currentInvoice,
  onSaveCurrent,
  onLoadRecord,
  onDuplicateNext,
  onDeleteRecord,
  onImportJson,
}) => {
  const importRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleImportFile = (file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as InvoiceData;
        if (parsed && Array.isArray(parsed.items)) {
          onImportJson(parsed);
          onClose();
        }
      } catch {
        // Ignore invalid JSON
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="no-print fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-[2px]">
      <div className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div>
            <h2 className="font-display text-base font-bold text-slate-900">
              Saved Invoices (Local)
            </h2>
            <p className="text-xs text-slate-500">
              Stored privately in your browser — never sent to a server.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Quick actions */}
        <div className="flex flex-wrap gap-2 border-b border-slate-100 bg-slate-50 px-5 py-3">
          <button
            type="button"
            onClick={onSaveCurrent}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-indigo-700 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            Save Current Draft
          </button>

          <button
            type="button"
            onClick={() => exportInvoiceJson(currentInvoice)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 cursor-pointer"
            title="Export current invoice as JSON backup"
          >
            <FileJson className="h-3.5 w-3.5" />
            Export
          </button>

          <button
            type="button"
            onClick={() => importRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 cursor-pointer"
            title="Import JSON backup"
          >
            <Upload className="h-3.5 w-3.5" />
            Import
          </button>
          <input
            ref={importRef}
            type="file"
            accept=".json,application/json"
            className="hidden"
            onChange={(e) => {
              handleImportFile(e.target.files?.[0]);
              e.target.value = '';
            }}
          />
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto p-5">
          {history.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 py-14 text-center">
              <FolderOpen className="h-9 w-9 text-slate-300" />
              <p className="mt-3 text-sm font-semibold text-slate-700">No saved invoices yet</p>
              <p className="mt-1 max-w-[240px] text-xs text-slate-500">
                Invoices are automatically saved here whenever you download a PDF or click &ldquo;Save Current Draft&rdquo;.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {history.map((rec) => (
                <div
                  key={rec.id}
                  className="rounded-xl border border-slate-200 bg-white p-3.5 transition hover:border-indigo-300 hover:shadow-xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-900">
                          {rec.data.invoiceNumber || 'Untitled'}
                        </span>
                        <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600">
                          {rec.data.documentType}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-slate-600">
                        {rec.data.to.name || 'Unnamed Client'}
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-400">
                        Issued {formatDisplayDate(rec.data.issueDate)}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="font-display text-sm font-bold tabular-nums text-slate-900">
                        {formatMoney(rec.total, rec.data.currency)}
                      </span>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center gap-2 border-t border-slate-100 pt-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        onLoadRecord(rec);
                        onClose();
                      }}
                      className="flex-1 rounded-lg bg-slate-100 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-700 cursor-pointer"
                    >
                      Open
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onDuplicateNext(rec);
                        onClose();
                      }}
                      className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg bg-indigo-50 py-1.5 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-100 cursor-pointer"
                      title="Duplicate with next sequential invoice number"
                    >
                      <CopyPlus className="h-3.5 w-3.5" />
                      Next #
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteRecord(rec.id)}
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                      title="Delete from history"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
