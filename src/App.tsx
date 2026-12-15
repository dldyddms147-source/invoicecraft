import { useEffect, useState } from 'react';
import { Eye, Lightbulb, PenLine } from 'lucide-react';
import { DownloadModal } from './components/DownloadModal';
import { Header } from './components/Header';
import { HistoryDrawer } from './components/HistoryDrawer';
import { InvoiceEditor } from './components/InvoiceEditor';
import { InvoicePreview } from './components/InvoicePreview';
import { LegalPage, LegalRoute } from './components/LegalPage';
import { MonetizationBanner } from './components/MonetizationBanner';
import { SeoContent } from './components/SeoContent';
import { SITE_URL } from './config/monetization';
import {
  addDaysISO,
  createBlankInvoice,
  createId,
  createSampleInvoice,
  formatDateISO,
} from './data/defaults';
import { buildNicheSampleInvoice, findNicheByPath } from './data/nicheTemplates';
import { InvoiceData, SavedInvoiceRecord } from './types/invoice';
import { incrementInvoiceNumber } from './utils/calculations';
import {
  deleteFromHistory,
  loadBusinessProfile,
  loadDraft,
  loadHistory,
  saveBusinessProfile,
  saveDraft,
  saveToHistory,
} from './utils/storage';

const DEFAULT_SEO_TITLE =
  'InvoiceCraft — Free Online Invoice Generator for Freelancers (Instant PDF)';
const DEFAULT_SEO_DESC =
  'Create professional freelance invoices, quotes, and receipts in 30 seconds. 100% free, no sign-up required, private browser storage, multi-currency, and instant vector PDF download.';

function getLegalRoute(pathname: string): LegalRoute | null {
  const clean = pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (clean === 'privacy' || clean === 'terms' || clean === 'about') {
    return clean;
  }
  return null;
}

export function App() {
  const [pathname, setPathname] = useState<string>(() => window.location.pathname);

  const [invoice, setInvoice] = useState<InvoiceData>(() => {
    const initialNiche = findNicheByPath(window.location.pathname);
    if (initialNiche) return buildNicheSampleInvoice(initialNiche);
    return loadDraft() ?? createSampleInvoice();
  });

  const [history, setHistory] = useState<SavedInvoiceRecord[]>(() => loadHistory());
  const [mobileTab, setMobileTab] = useState<'edit' | 'preview'>('edit');
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const [profileSavedFlash, setProfileSavedFlash] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const legalPage = getLegalRoute(pathname);
  const activeNiche = legalPage ? null : findNicheByPath(pathname);

  // Listen to browser back/forward navigation
  useEffect(() => {
    const onPopState = () => {
      const nextPath = window.location.pathname;
      setPathname(nextPath);
      const nextNiche = findNicheByPath(nextPath);
      if (nextNiche) {
        setInvoice(buildNicheSampleInvoice(nextNiche));
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Sync page <title>, meta description, and canonical link per SEO route
  useEffect(() => {
    let title = DEFAULT_SEO_TITLE;
    let desc = DEFAULT_SEO_DESC;
    let canonical = `${SITE_URL}/`;

    if (activeNiche) {
      title = activeNiche.seoTitle;
      desc = activeNiche.seoDescription;
      canonical = `${SITE_URL}/${activeNiche.slug}`;
    } else if (legalPage === 'privacy') {
      title = 'Privacy Policy — InvoiceCraft';
      desc = 'InvoiceCraft keeps 100% of your invoice data locally in your browser.';
      canonical = `${SITE_URL}/privacy`;
    } else if (legalPage === 'terms') {
      title = 'Terms of Service — InvoiceCraft';
      desc = 'Terms of service for using InvoiceCraft free online invoice generator.';
      canonical = `${SITE_URL}/terms`;
    } else if (legalPage === 'about') {
      title = 'About & Contact — InvoiceCraft';
      desc = 'Learn about InvoiceCraft, a free privacy-first PDF invoice maker for freelancers.';
      canonical = `${SITE_URL}/about`;
    }

    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', desc);
    const canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) canonicalLink.setAttribute('href', canonical);
  }, [activeNiche, legalPage]);

  // Auto-save current draft locally whenever invoice changes
  useEffect(() => {
    saveDraft(invoice);
  }, [invoice]);

  const navigatePath = (nextPath: string) => {
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setPathname(nextPath);
    const nextNiche = findNicheByPath(nextPath);
    if (nextNiche) {
      setInvoice(buildNicheSampleInvoice(nextNiche));
      showToast(`Loaded ${nextNiche.shortLabel} preset.`);
    }
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2800);
  };

  const handleSaveProfile = () => {
    saveBusinessProfile(invoice);
    setProfileSavedFlash(true);
    showToast('Sender info & payment instructions saved as your default.');
    window.setTimeout(() => setProfileSavedFlash(false), 2200);
  };

  const handleDownloadPdf = async () => {
    setIsGeneratingPdf(true);
    try {
      const { generateInvoicePdf } = await import('./utils/pdfGenerator');
      await generateInvoicePdf(invoice);
      const updatedHistory = saveToHistory(invoice);
      setHistory(updatedHistory);
      setShowDownloadModal(true);
    } catch (err) {
      console.error('PDF generation failed:', err);
      showToast('Could not generate PDF. Try Print -> Save as PDF.');
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handleSaveToHistory = () => {
    const updated = saveToHistory(invoice);
    setHistory(updated);
    showToast(`Saved ${invoice.invoiceNumber || 'draft'} to local history.`);
  };

  const handleLoadSample = () => {
    if (legalPage) navigatePath('/');
    setInvoice(activeNiche ? buildNicheSampleInvoice(activeNiche) : createSampleInvoice());
    showToast('Loaded sample freelance invoice.');
  };

  const handleNewBlank = () => {
    if (legalPage) navigatePath('/');
    const profile = loadBusinessProfile() ?? undefined;
    setInvoice(createBlankInvoice(profile));
    showToast(
      profile ? 'Started new invoice with your saved profile.' : 'Started a blank invoice.'
    );
  };

  const handleDuplicateNext = (source: InvoiceData) => {
    const today = formatDateISO(new Date());
    const nextInvoice: InvoiceData = {
      ...source,
      id: createId(),
      invoiceNumber: incrementInvoiceNumber(source.invoiceNumber),
      issueDate: today,
      dueDate: addDaysISO(today, 14),
      amountPaid: 0,
      updatedAt: new Date().toISOString(),
    };
    setInvoice(nextInvoice);
    showToast(`Created ${nextInvoice.invoiceNumber} ready for editing.`);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Header
        historyCount={history.length}
        onGoHome={() => navigatePath('/')}
        onOpenHistory={() => setIsHistoryOpen(true)}
        onLoadSample={handleLoadSample}
        onNewBlank={handleNewBlank}
        onPrint={() => window.print()}
        onDownloadPdf={handleDownloadPdf}
        isGeneratingPdf={isGeneratingPdf}
      />

      {legalPage ? (
        <LegalPage page={legalPage} onNavigateHome={() => navigatePath('/')} />
      ) : (
        <>
          {/* Hero Intro Strip */}
          <div className="no-print mx-auto max-w-[1440px] px-4 pt-6 pb-2 sm:px-6">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h1 className="font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                  {activeNiche ? activeNiche.h1 : 'Free Online Invoice Generator'}
                </h1>
                <p className="mt-1 max-w-2xl text-sm text-slate-500">
                  {activeNiche
                    ? activeNiche.subtitle
                    : 'Create clean, client-ready PDF invoices in 30 seconds. No sign-up, no watermarks.'}
                </p>
              </div>

              {/* Mobile Edit / Preview Switcher */}
              <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-xs lg:hidden">
                <button
                  type="button"
                  onClick={() => setMobileTab('edit')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    mobileTab === 'edit' ? 'bg-indigo-600 text-white' : 'text-slate-600'
                  }`}
                >
                  <PenLine className="h-3.5 w-3.5" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => setMobileTab('preview')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    mobileTab === 'preview' ? 'bg-indigo-600 text-white' : 'text-slate-600'
                  }`}
                >
                  <Eye className="h-3.5 w-3.5" />
                  Live Preview
                </button>
              </div>
            </div>

            {/* Profession-Specific Tip Banner (adds unique value & SEO relevance on niche URLs) */}
            {activeNiche && (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-indigo-100 bg-indigo-50/70 px-4 py-3 text-xs text-indigo-950">
                <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
                <div>
                  <span className="font-bold">{activeNiche.tipTitle}:</span> {activeNiche.tipBody}
                </div>
              </div>
            )}
          </div>

          {/* Main Split Workspace */}
          <main className="mx-auto max-w-[1440px] px-4 pt-4 sm:px-6">
            <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
              {/* Left: Form Editor */}
              <div
                className={`no-print lg:col-span-5 ${
                  mobileTab === 'preview' ? 'hidden lg:block' : 'block'
                }`}
              >
                <InvoiceEditor
                  invoice={invoice}
                  onChange={setInvoice}
                  onSaveProfile={handleSaveProfile}
                  profileSavedFlash={profileSavedFlash}
                />
              </div>

              {/* Right: Sticky Live A4 Paper Preview */}
              <div
                className={`print-only-container lg:sticky lg:top-20 lg:col-span-7 ${
                  mobileTab === 'edit' ? 'hidden lg:block' : 'block'
                }`}
              >
                <div className="no-print mb-2.5 flex items-center justify-between px-1">
                  <span className="text-xs font-semibold text-slate-500">
                    Live A4 Preview · Auto-saved locally
                  </span>
                  <span className="rounded-full bg-slate-200/70 px-2.5 py-0.5 text-[11px] font-medium text-slate-600 capitalize">
                    {invoice.template} template
                  </span>
                </div>
                <InvoicePreview invoice={invoice} />
              </div>
            </div>
          </main>

          {/* Monetization & SEO Sections */}
          <MonetizationBanner />
          <SeoContent activeSlug={activeNiche?.slug ?? null} onNavigatePath={navigatePath} />
        </>
      )}

      {/* History Drawer */}
      <HistoryDrawer
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={history}
        currentInvoice={invoice}
        onSaveCurrent={handleSaveToHistory}
        onLoadRecord={(rec) => {
          if (legalPage) navigatePath('/');
          setInvoice(rec.data);
          showToast(`Loaded ${rec.data.invoiceNumber}.`);
        }}
        onDuplicateNext={(rec) => {
          if (legalPage) navigatePath('/');
          handleDuplicateNext(rec.data);
        }}
        onDeleteRecord={(id) => {
          setHistory(deleteFromHistory(id));
          showToast('Removed invoice from history.');
        }}
        onImportJson={(imported) => {
          if (legalPage) navigatePath('/');
          setInvoice(imported);
          showToast(`Imported ${imported.invoiceNumber || 'invoice'}.`);
        }}
      />

      {/* Post-Download Modal */}
      <DownloadModal
        isOpen={showDownloadModal}
        invoiceNumber={invoice.invoiceNumber}
        onClose={() => setShowDownloadModal(false)}
        onDuplicateForNext={() => handleDuplicateNext(invoice)}
      />

      {/* Subtle Toast Notification */}
      {toastMessage && (
        <div className="no-print fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full bg-slate-900 px-4 py-2.5 text-xs font-medium text-white shadow-lg">
          {toastMessage}
        </div>
      )}
    </div>
  );
}

export default App;
