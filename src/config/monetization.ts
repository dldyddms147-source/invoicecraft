/**
 * Central Monetization Config for InvoiceCraft.
 * Replace placeholder URLs/IDs below with your own approved partner links and AdSense ID.
 */
export const SITE_URL = 'https://invoicecraft-rho.vercel.app';

export const MONETIZATION_CONFIG = {
  /**
   * 1. Tip Jar / Buy Me a Coffee (Zero approval wait — earn tips from Day 1)
   * Create a free page at https://buymeacoffee.com or https://ko-fi.com and paste your URL here.
   */
  tipJar: {
    enabled: true,
    label: 'Support InvoiceCraft (Buy a Coffee)',
    url: 'https://buymeacoffee.com/', // <-- Replace with your Buy Me a Coffee or Ko-fi link
  },

  /**
   * 2. High-EPC Freelancer Affiliate Partners ($10–$50+ per referral)
   * Apply for free to Wise Partner, Payoneer Affiliate, or FreshBooks/Bonsai Affiliate
   * and paste your tracking URLs below.
   */
  affiliates: [
    {
      id: 'wise',
      name: 'Wise Business',
      badge: 'Lowest FX Fees',
      description:
        'Receive USD, EUR, GBP, and AUD like a local with real mid-market exchange rates and save up to 5x vs bank wires.',
      cta: 'Open Wise Business',
      url: 'https://wise.com/business/', // <-- Replace with your Wise affiliate URL
    },
    {
      id: 'payoneer',
      name: 'Payoneer',
      badge: '190+ Countries',
      description:
        'Built for international contractors and freelancers billing global clients or marketplaces seamlessly.',
      cta: 'Try Payoneer Free',
      url: 'https://www.payoneer.com/', // <-- Replace with your Payoneer affiliate URL
    },
    {
      id: 'freshbooks',
      name: 'FreshBooks / Accounting',
      badge: 'Tax & Bookkeeping',
      description:
        'Automatically track paid invoices, categorize deductible business expenses, and simplify freelance tax season.',
      cta: 'Explore Bookkeeping',
      url: 'https://www.freshbooks.com/', // <-- Replace with your FreshBooks/Wave affiliate URL
    },
  ],

  /**
   * 3. Google AdSense (Automatic display ad revenue)
   * After approval, paste your publisher ID (e.g. "ca-pub-1234567890123456")
   * and ad unit slot ID (e.g. "9876543210").
   */
  adsense: {
    publisherId: '', // e.g. 'ca-pub-xxxxxxxxxxxxxxxx'
    horizontalSlotId: '', // e.g. '1234567890'
  },

  /**
   * Contact email shown on About / Privacy pages (required for Google AdSense trust signals)
   */
  contactEmail: 'hello@invoicecraft.app',
};
