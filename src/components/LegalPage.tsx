import React from 'react';
import { ArrowLeft, Mail, ShieldCheck } from 'lucide-react';
import { MONETIZATION_CONFIG } from '../config/monetization';

export type LegalRoute = 'privacy' | 'terms' | 'about';

interface LegalPageProps {
  page: LegalRoute;
  onNavigateHome: () => void;
}

export const LegalPage: React.FC<LegalPageProps> = ({ page, onNavigateHome }) => {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <button
        type="button"
        onClick={onNavigateHome}
        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 cursor-pointer"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Invoice Generator
      </button>

      <article className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-10">
        {page === 'privacy' && (
          <div className="space-y-5 text-sm leading-relaxed text-slate-600">
            <div className="flex items-center gap-2 text-emerald-700">
              <ShieldCheck className="h-5 w-5" />
              <span className="text-xs font-bold tracking-wider uppercase">Privacy First</span>
            </div>
            <h1 className="font-display text-2xl font-extrabold text-slate-900">Privacy Policy</h1>
            <p className="text-xs text-slate-400">Last updated: December 2026</p>

            <section className="space-y-2">
              <h2 className="font-display text-base font-bold text-slate-900">
                1. Local-Only Invoice Data
              </h2>
              <p>
                InvoiceCraft is designed as a 100% browser-based invoice generator. All invoice
                details you enter — including business names, client addresses, uploaded logos, line
                items, totals, and invoice history — are stored exclusively inside your own
                browser&apos;s <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">localStorage</code>.
                We do not collect, transmit, or store your invoice content on external servers.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-base font-bold text-slate-900">
                2. Advertising &amp; Third-Party Cookies
              </h2>
              <p>
                To keep InvoiceCraft completely free with zero watermarks, we may display display
                advertisements (such as Google AdSense) and recommend affiliate partner tools (such
                as international payout and bookkeeping services). Third-party advertising vendors,
                including Google, may use cookies to serve ads based on your prior visits to this or
                other websites. You may opt out of personalized advertising at any time through{' '}
                <a
                  href="https://adssettings.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-indigo-600 underline"
                >
                  Google Ads Settings
                </a>
                .
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-base font-bold text-slate-900">
                3. Affiliate Links Disclosure
              </h2>
              <p>
                Some links in our Freelancer Toolkit section are affiliate links. If you sign up for
                a partner service through those links, InvoiceCraft may earn a referral commission
                at no additional cost to you.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-base font-bold text-slate-900">
                4. Deleting Your Data
              </h2>
              <p>
                Because all data resides locally on your device, you can delete any saved invoice
                from the History drawer or clear your browser&apos;s site data at any time to
                permanently erase everything.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-base font-bold text-slate-900">5. Contact</h2>
              <p>
                Questions about this Privacy Policy? Contact us at{' '}
                <a
                  href={`mailto:${MONETIZATION_CONFIG.contactEmail}`}
                  className="font-medium text-indigo-600 underline"
                >
                  {MONETIZATION_CONFIG.contactEmail}
                </a>
                .
              </p>
            </section>
          </div>
        )}

        {page === 'terms' && (
          <div className="space-y-5 text-sm leading-relaxed text-slate-600">
            <h1 className="font-display text-2xl font-extrabold text-slate-900">
              Terms of Service
            </h1>
            <p className="text-xs text-slate-400">Last updated: December 2026</p>

            <section className="space-y-2">
              <h2 className="font-display text-base font-bold text-slate-900">
                1. Use of Service
              </h2>
              <p>
                InvoiceCraft is provided free of charge for creating, previewing, and downloading
                PDF invoices, estimates, and receipts for personal or commercial use.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-base font-bold text-slate-900">
                2. Accuracy &amp; Tax Compliance
              </h2>
              <p>
                InvoiceCraft provides calculation utilities and document templates on an &ldquo;as
                is&rdquo; basis. You are solely responsible for verifying invoice totals, applicable
                sales tax/VAT/GST rules, legal disclosures, and accounting compliance in your
                jurisdiction.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-base font-bold text-slate-900">
                3. Local Backups
              </h2>
              <p>
                Because InvoiceCraft does not host your invoices in the cloud, clearing browser
                storage or switching devices may remove saved drafts. We recommend downloading PDFs
                and exporting JSON backups for important records.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-base font-bold text-slate-900">
                4. Limitation of Liability
              </h2>
              <p>
                InvoiceCraft shall not be liable for any indirect, incidental, or consequential
                damages arising from the use or inability to use the tool.
              </p>
            </section>
          </div>
        )}

        {page === 'about' && (
          <div className="space-y-5 text-sm leading-relaxed text-slate-600">
            <h1 className="font-display text-2xl font-extrabold text-slate-900">
              About InvoiceCraft
            </h1>
            <p>
              InvoiceCraft was built for independent freelancers, designers, developers,
              consultants, and video editors who just want to send a sharp, professional PDF invoice
              in 30 seconds — without creating yet another SaaS account, paying monthly subscription
              fees, or uploading sensitive client revenue data to third-party databases.
            </p>
            <p>
              Every document you generate uses crisp vector PDF typography, supports 16+ global
              currencies, and stays 100% private in your browser.
            </p>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
              <div className="flex items-center gap-2 text-slate-900">
                <Mail className="h-4 w-4 text-indigo-600" />
                <h2 className="font-display text-sm font-bold">Contact &amp; Feedback</h2>
              </div>
              <p className="mt-2 text-xs text-slate-600">
                Have a feature request, bug report, or partnership inquiry? Reach out anytime at{' '}
                <a
                  href={`mailto:${MONETIZATION_CONFIG.contactEmail}`}
                  className="font-semibold text-indigo-600 underline"
                >
                  {MONETIZATION_CONFIG.contactEmail}
                </a>
                .
              </p>
            </div>
          </div>
        )}
      </article>
    </div>
  );
};
