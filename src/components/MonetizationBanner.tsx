import React from 'react';
import { ArrowUpRight, CreditCard, Globe2, Landmark } from 'lucide-react';

/**
 * Swap these URLs with your approved affiliate links (e.g., Wise Partner, Payoneer, FreshBooks).
 * See MONETIZATION_GUIDE.md for step-by-step instructions.
 */
const AFFILIATE_PARTNERS = [
  {
    name: 'Wise Business',
    badge: 'Lowest FX Fees',
    description:
      'Get local USD, EUR, GBP, and AUD bank details to receive client wires with real mid-market exchange rates.',
    cta: 'Explore Wise',
    url: 'https://wise.com/business/',
    icon: Globe2,
  },
  {
    name: 'Payoneer',
    badge: 'Global Marketplaces',
    description:
      'Ideal for international contractors billing clients across 190+ countries and freelance platforms.',
    cta: 'Explore Payoneer',
    url: 'https://www.payoneer.com/',
    icon: CreditCard,
  },
  {
    name: 'Wave / Accounting',
    badge: 'Bookkeeping',
    description:
      'Track paid invoices, categorize freelance expenses, and prepare clean year-end tax reports.',
    cta: 'Learn More',
    url: 'https://www.waveapps.com/',
    icon: Landmark,
  },
];

export const MonetizationBanner: React.FC = () => {
  return (
    <section
      id="freelancer-payout-partners"
      className="no-print mx-auto mt-14 max-w-[1440px] px-4 sm:px-6"
    >
      {/* Partner Recommendations (High-EPC Freelancer Affiliate Area) */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="text-[11px] font-bold tracking-widest text-indigo-600 uppercase">
              Freelancer Toolkit
            </span>
            <h2 className="font-display mt-1 text-xl font-extrabold tracking-tight text-slate-900">
              Get paid internationally without losing 4% to bank fees
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Pair your InvoiceCraft PDFs with low-fee multi-currency accounts built for global freelancers.
            </p>
          </div>
          <span className="text-[11px] text-slate-400">
            Disclosure: Links below may be affiliate partners at no extra cost to you.
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {AFFILIATE_PARTNERS.map((partner) => {
            const Icon = partner.icon;
            return (
              <a
                key={partner.name}
                href={partner.url}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/60 p-5 transition hover:border-indigo-300 hover:bg-white hover:shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white">
                      <Icon className="h-4 w-4" />
                    </div>
                    <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 ring-1 ring-slate-200">
                      {partner.badge}
                    </span>
                  </div>
                  <h3 className="font-display mt-3.5 text-sm font-bold text-slate-900">
                    {partner.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {partner.description}
                  </p>
                </div>
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 group-hover:text-indigo-700">
                  {partner.cta}
                  <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </a>
            );
          })}
        </div>
      </div>

      {/* Google AdSense Slot Placeholder (Replace inner content with AdSense <ins> tag after approval) */}
      <div
        id="adsense-slot-horizontal"
        aria-label="Advertisement"
        className="mt-8 flex min-h-[96px] items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-100/60 px-4 py-5 text-center"
      >
        <div>
          <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
            Sponsor / Google AdSense Slot (Responsive Horizontal Banner)
          </p>
          <p className="mt-0.5 text-xs text-slate-400">
            Non-intrusive placement below the editor — keeps user experience fast and clean.
          </p>
        </div>
      </div>
    </section>
  );
};
