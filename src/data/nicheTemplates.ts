import { InvoiceData, TemplateId } from '../types/invoice';
import { addDaysISO, createId, formatDateISO } from './defaults';

export interface NichePageConfig {
  slug: string;
  shortLabel: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  subtitle: string;
  tipTitle: string;
  tipBody: string;
  template: TemplateId;
  accentColor: string;
  sampleFromName: string;
  sampleClientName: string;
  sampleInvoiceNumber: string;
  sampleItems: { description: string; details: string; quantity: number; rate: number }[];
  sampleNotes: string;
}

export const NICHE_PAGES: NichePageConfig[] = [
  {
    slug: 'freelance-designer-invoice-template',
    shortLabel: 'Graphic & UI Designer',
    seoTitle: 'Free Freelance Designer Invoice Template (Instant PDF) — InvoiceCraft',
    seoDescription:
      'Create a clean graphic design, branding, or UI/UX freelance invoice PDF in 30 seconds. Pre-filled design milestones, deposit support, zero sign-up.',
    h1: 'Freelance Designer Invoice Template',
    subtitle:
      'Tailored for UI/UX, brand identity, and graphic designers. Includes milestone line items, deposit deductions, and custom brand colors.',
    tipTitle: 'Designer Billing Tip',
    tipBody:
      'Split large branding or UI projects into a 50% upfront deposit and 50% final delivery milestone. Use the "Amount Already Paid" field to show the deposit clearly on your final invoice.',
    template: 'modern',
    accentColor: '#4F46E5',
    sampleFromName: 'Studio Vega Design',
    sampleClientName: 'Lumina Coffee Roasters',
    sampleInvoiceNumber: 'DES-2026-014',
    sampleItems: [
      {
        description: 'Brand Identity & Logo System',
        details: 'Primary mark, typography palette, color tokens, and brand usage guide',
        quantity: 1,
        rate: 1800,
      },
      {
        description: 'Packaging & Label Design (3 SKUs)',
        details: 'Print-ready CMYK dielines + 2 revision rounds included',
        quantity: 3,
        rate: 350,
      },
      {
        description: 'Social Media Launch Kit',
        details: '12 editable Figma templates for Instagram & product launch',
        quantity: 1,
        rate: 450,
      },
    ],
    sampleNotes:
      'Final editable source files are transferred upon receipt of balance due. Thank you for collaborating!',
  },
  {
    slug: 'software-developer-invoice-template',
    shortLabel: 'Software Developer',
    seoTitle: 'Free Software Developer & Freelance Programmer Invoice Generator — InvoiceCraft',
    seoDescription:
      'Generate crisp developer and engineering contractor invoices with hourly sprint tracking, retainer billing, and instant vector PDF export.',
    h1: 'Software Developer Invoice Generator',
    subtitle:
      'Built for freelance engineers, web developers, and technical contractors. Track hourly sprints, API milestones, and retainer fees effortlessly.',
    tipTitle: 'Developer Billing Tip',
    tipBody:
      'Itemize engineering work by sprint or feature module rather than a single vague line. Including commit/PR scope or hours helps engineering managers approve invoices on the same day.',
    template: 'minimal',
    accentColor: '#0F172A',
    sampleFromName: 'DevCraft Engineering LLC',
    sampleClientName: 'CloudScale Systems Inc.',
    sampleInvoiceNumber: 'DEV-2026-042',
    sampleItems: [
      {
        description: 'Full-Stack Next.js & TypeScript Sprint (Week 1–2)',
        details: 'Auth flow refactor, Stripe webhook integration, and automated unit tests',
        quantity: 32,
        rate: 110,
      },
      {
        description: 'PostgreSQL Query & Index Optimization',
        details: 'Reduced dashboard P95 latency from 1.4s to 180ms',
        quantity: 6,
        rate: 110,
      },
      {
        description: 'Production Deployment & Monitoring Setup',
        details: 'CI/CD pipeline configuration and error alerting',
        quantity: 1,
        rate: 500,
      },
    ],
    sampleNotes:
      'Payment due within 14 days (Net 14). Detailed timesheet log available on request.',
  },
  {
    slug: 'video-editor-invoice-template',
    shortLabel: 'Video Editor',
    seoTitle: 'Free Video Editor & YouTube Freelancer Invoice Template (PDF) — InvoiceCraft',
    seoDescription:
      'Free online invoice generator for video editors, YouTube creators, and motion designers. Bill per video, short-form pack, or hourly edits.',
    h1: 'Video Editor Invoice Template',
    subtitle:
      'Designed for YouTube editors, Shorts/Reels freelancers, and motion graphics artists. Bill per episode, short-form bundle, or revision round.',
    tipTitle: 'Video Editor Billing Tip',
    tipBody:
      'Clearly separate base edit pricing from extra revision rounds, rush turnaround fees, and custom thumbnails so clients immediately see the value of each deliverable.',
    template: 'modern',
    accentColor: '#E11D48',
    sampleFromName: 'FrameCut Post Production',
    sampleClientName: 'CreatorPulse Media',
    sampleInvoiceNumber: 'VID-2026-028',
    sampleItems: [
      {
        description: 'Long-Form YouTube Video Edit (12–18 min)',
        details: 'A-roll cut, custom motion graphics, sound design, and color grade',
        quantity: 4,
        rate: 320,
      },
      {
        description: 'Vertical Shorts / Reels Cutdowns (60s)',
        details: 'Dynamic captions, hook pacing, and safe-zone formatting',
        quantity: 8,
        rate: 65,
      },
      {
        description: 'Custom Thumbnail Design (A/B Variants)',
        details: '2 high-CTR thumbnail concepts per long-form upload',
        quantity: 4,
        rate: 45,
      },
    ],
    sampleNotes:
      'Includes up to 2 revision rounds per video. Master 4K exports delivered via Drive upon payment.',
  },
  {
    slug: 'consultant-invoice-template',
    shortLabel: 'Consultant & Advisor',
    seoTitle: 'Free Consulting Invoice Template & PDF Generator — InvoiceCraft',
    seoDescription:
      'Create executive-ready consulting invoices in seconds. Supports monthly retainers, strategy workshops, advisory sessions, and PO numbers.',
    h1: 'Consultant Invoice Template',
    subtitle:
      'Clean, authoritative billing for management, marketing, and strategy consultants. Built for corporate procurement with PO number and Tax ID fields.',
    tipTitle: 'Consulting Billing Tip',
    tipBody:
      'Always ask corporate clients for their Purchase Order (PO) number before invoicing and enter it in Section 2—most enterprise AP teams hold payment until a PO number appears on the PDF.',
    template: 'classic',
    accentColor: '#059669',
    sampleFromName: 'Meridian Growth Advisory',
    sampleClientName: 'Apex Retail Group',
    sampleInvoiceNumber: 'CON-2026-009',
    sampleItems: [
      {
        description: 'Monthly Fractional Growth Retainer',
        details: 'Weekly executive syncs, funnel audit, and KPI dashboard oversight',
        quantity: 1,
        rate: 3500,
      },
      {
        description: 'Q4 Go-To-Market Strategy Workshop',
        details: 'Half-day leadership workshop + 25-slide actionable roadmap deck',
        quantity: 1,
        rate: 1500,
      },
    ],
    sampleNotes:
      'Net 15 terms per Consulting Agreement. Please reference Invoice # and PO # on wire transfer.',
  },
  {
    slug: 'copywriter-invoice-template',
    shortLabel: 'Copywriter & Writer',
    seoTitle: 'Free Freelance Copywriter & Content Writer Invoice Template — InvoiceCraft',
    seoDescription:
      'Instant PDF invoice maker for freelance copywriters, SEO bloggers, and technical writers. Bill per article, landing page, or word count.',
    h1: 'Freelance Copywriter Invoice Template',
    subtitle:
      'Simple, polished invoicing for conversion copywriters, SEO writers, and newsletter ghostwriters. Bill per deliverable, campaign, or word count.',
    tipTitle: 'Copywriter Billing Tip',
    tipBody:
      'Specify deliverable titles and word counts or campaign names right under each item so marketing teams can reconcile invoices against their content calendar instantly.',
    template: 'minimal',
    accentColor: '#0D9488',
    sampleFromName: 'ClearLine Copy Studio',
    sampleClientName: 'FinFlow SaaS',
    sampleInvoiceNumber: 'CPY-2026-019',
    sampleItems: [
      {
        description: 'SaaS Homepage & Pricing Page Conversion Copy',
        details: 'Customer research interviews, wireframe copy, and headline variants',
        quantity: 1,
        rate: 1400,
      },
      {
        description: 'Long-Form SEO Blog Articles (2,000+ words)',
        details: 'Keyword briefs, internal linking, and meta descriptions included',
        quantity: 4,
        rate: 280,
      },
      {
        description: '5-Part Onboarding Email Sequence',
        details: 'Welcome, activation, case study, and upgrade nurture emails',
        quantity: 1,
        rate: 650,
      },
    ],
    sampleNotes:
      'Full copyright transfers to client upon final payment. Thank you for working together!',
  },
  {
    slug: 'contractor-invoice-template',
    shortLabel: 'Independent Contractor',
    seoTitle: 'Free Independent Contractor Invoice Generator (1099 / Global PDF) — InvoiceCraft',
    seoDescription:
      'Create compliant independent contractor and 1099 PDF invoices with multi-currency support, Tax/VAT IDs, and instant browser-private downloads.',
    h1: 'Independent Contractor Invoice Generator',
    subtitle:
      'Everything global contractors and 1099 freelancers need: multi-currency billing, Tax/EIN/VAT fields, and crisp accounting-ready PDFs.',
    tipTitle: 'Contractor Billing Tip',
    tipBody:
      'If you bill overseas clients across borders, include exact international payout details (Wise / ACH / IBAN / SWIFT) in Payment Instructions so transfers settle without intermediary delays.',
    template: 'classic',
    accentColor: '#2563EB',
    sampleFromName: 'Jordan Lee Contracting',
    sampleClientName: 'Summit Operations Ltd.',
    sampleInvoiceNumber: 'CTR-2026-031',
    sampleItems: [
      {
        description: 'Project Operations & Vendor Coordination',
        details: 'Monthly contractor services (40 hrs @ $75/hr)',
        quantity: 40,
        rate: 75,
      },
      {
        description: 'Process Documentation & SOP Handover',
        details: 'Standard operating procedures and onboarding checklist',
        quantity: 1,
        rate: 600,
      },
    ],
    sampleNotes:
      'Independent contractor services billed under Master Services Agreement. Payment due Net 15.',
  },
];

export function findNicheByPath(pathname: string): NichePageConfig | null {
  const clean = pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (!clean) return null;
  return NICHE_PAGES.find((p) => p.slug === clean) ?? null;
}

export function buildNicheSampleInvoice(niche: NichePageConfig): InvoiceData {
  const today = formatDateISO(new Date());
  const due = addDaysISO(today, 14);

  return {
    id: createId(),
    documentType: 'INVOICE',
    template: niche.template,
    accentColor: niche.accentColor,
    logoDataUrl: null,
    invoiceNumber: niche.sampleInvoiceNumber,
    issueDate: today,
    dueDate: due,
    poNumber: '',
    currency: 'USD',
    from: {
      name: niche.sampleFromName,
      email: 'billing@yourstudio.co',
      address: '120 Business Ave, Suite 400\nAustin, TX 78701\nUnited States',
      taxId: '',
    },
    to: {
      name: niche.sampleClientName,
      email: 'accounts@clientcompany.com',
      address: '500 Market St\nSan Francisco, CA 94105\nUnited States',
      taxId: '',
    },
    items: niche.sampleItems.map((it) => ({
      id: createId(),
      ...it,
    })),
    taxLabel: 'Tax',
    taxRate: 0,
    discountType: 'percent',
    discountValue: 0,
    shipping: 0,
    amountPaid: 0,
    notes: niche.sampleNotes,
    paymentInstructions:
      'Wise / ACH Bank Transfer:\nAccount Name: Your Legal Name / LLC\nRouting: 026073150 · Account: 8392014451',
    updatedAt: new Date().toISOString(),
  };
}
