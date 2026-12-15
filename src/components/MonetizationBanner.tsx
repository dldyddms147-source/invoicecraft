import React, { useEffect } from 'react';
import { ArrowUpRight, CreditCard, Globe2, Landmark } from 'lucide-react';
import { MONETIZATION_CONFIG } from '../config/monetization';

const PARTNER_ICONS = {
  wise: Globe2,
  payoneer: CreditCard,
  freshbooks: Landmark,
} as const;

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

export const MonetizationBanner: React.FC = () => {
  const { publisherId, horizontalSlotId } = MONETIZATION_CONFIG.adsense;
  const hasLiveAdsense = Boolean(publisherId && horizontalSlotId);

  useEffect(() => {
    if (!hasLiveAdsense) return;

    const scriptId = 'adsense-global-script';
    if (!document.getElementById(scriptId)) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.async = true;
      script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(
        publisherId
      )}`;
      script.crossOrigin = 'anonymous';
      document.head.appendChild(script);
    }

    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // AdSense script will pick up once loaded
    }
  }, [hasLiveAdsense, publisherId]);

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
              Pair your InvoiceCraft PDFs with low-fee multi-currency accounts built for global
              freelancers.
            </p>
          </div>
          <span className="text-[11px] text-slate-400">
            Disclosure: Links below may be affiliate partners at no extra cost to you.
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {MONETIZATION_CONFIG.affiliates.map((partner) => {
            const Icon =
              PARTNER_ICONS[partner.id as keyof typeof PARTNER_ICONS] ?? Globe2;
            return (
              <a
                key={partner.id}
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

      {/* Live Google AdSense Unit (renders automatically once publisherId & horizontalSlotId are set in src/config/monetization.ts) */}
      {hasLiveAdsense && (
        <div
          id="adsense-slot-horizontal"
          aria-label="Advertisement"
          className="mt-8 overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-3 text-center"
        >
          <ins
            className="adsbygoogle"
            style={{ display: 'block' }}
            data-ad-client={publisherId}
            data-ad-slot={horizontalSlotId}
            data-ad-format="auto"
            data-full-width-responsive="true"
          />
        </div>
      )}
    </section>
  );
};
