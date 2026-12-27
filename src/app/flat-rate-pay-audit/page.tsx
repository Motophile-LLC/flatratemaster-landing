import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  FileSearch,
  ShieldCheck,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CtaButton from "@/components/CtaButton";
import FaqSection from "@/components/FaqSection";
import JsonLd from "@/components/JsonLd";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPayAuditHowToJsonLd,
  SITE_URL,
  TRADE_PAGES,
  type FaqItem,
} from "@/lib/seo-data";

export const metadata: Metadata = {
  title: "How to Audit Your Flat-Rate Pay Sheet & Catch Shorted Hours",
  description:
    "Learn the 5-step workflow to audit your shop flag sheet before payroll closes. Spot dropped carryovers, cut warranty time, split-ticket errors, and missing ROs.",
  alternates: {
    canonical: "/flat-rate-pay-audit",
  },
  openGraph: {
    type: "article",
    url: `${SITE_URL}/flat-rate-pay-audit`,
    title:
      "How to Audit Your Flat-Rate Pay Sheet & Catch Shorted Hours | Flat Rate Master",
    description:
      "A practical 5-step flat-rate pay-sheet audit guide for automotive, diesel, collision, marine, RV, and powersports technicians.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Flat Rate Master — Flat-Rate Pay-Sheet Audit Guide",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Audit Your Flat-Rate Pay Sheet & Catch Shorted Hours",
    description:
      "Catch dropped carryovers, shaved warranty hours, and missing RO lines before payroll closes.",
    images: ["/twitter-image"],
  },
};

const PAY_LEAKS = [
  {
    title: "Dropped carryover ROs",
    detail:
      "Tickets waiting on backordered parts roll across pay periods. If payroll posts a 0.0-hour carryover and you don't track it independently, it disappears off next week's flag sheet.",
  },
  {
    title: "Shaved warranty & diagnostic time",
    detail:
      "Warranty clerks and advisors routinely reduce complex diag or warranty times between RO closeout and payroll posting without notifying the technician.",
  },
  {
    title: "Split-ticket misallocations",
    detail:
      "When two techs or departments touch the same vehicle (body/paint, helper hours, recalls), labor fractions often land on the wrong tech number.",
  },
  {
    title: "Zero-hour lines buried on final invoices",
    detail:
      "Open concerns or pending approvals logged at 0.00 hours get closed out silently unless flagged automatically before the period ends.",
  },
  {
    title: "Miskeyed or transposed RO numbers",
    detail:
      "One wrong digit on a shop payroll sheet keeps an entire multi-hour repair off your check until you reconcile every ticket line-by-line.",
  },
] as const;

const AUDIT_STEPS = [
  {
    step: "Step 1",
    title: "Set your exact pay period range",
    detail:
      "Open Audit in Flat Rate Master and pick your Start Date and End Date — or tap the Current, Previous, or 2 ago quick presets calculated from your Settings.",
  },
  {
    step: "Step 2",
    title: "Capture your shop pay summary sheet",
    detail:
      "On Free, check off paid events manually in the Event Checklist. On Pro, tap Capture Pay Summary Sheet and photograph one flat page per photo (including any printed Totals row).",
  },
  {
    step: "Step 3",
    title: "Verify extracted numbers against printed totals",
    detail:
      "Tap Compare Hours. Flat Rate Master auto-rotates sideways pages and extracts every RO line with AI OCR so you can zoom, check, and confirm against your printed sheet totals.",
  },
  {
    step: "Step 4",
    title: "Compare line-by-line against your RO log",
    detail:
      "Tap Compare with Log. Every repair order is tagged immediately as Match, Short-paid, Overpaid, Not in log, or Not on sheet.",
  },
  {
    step: "Step 5",
    title: "Resolve discrepancies before payroll closes",
    detail:
      "Use 1-tap add for valid ROs missing from your log, export your unpaid RO .txt summary, and hand exact RO numbers and hour differences to your service desk.",
  },
] as const;

const STATUS_ROWS = [
  {
    status: "Match",
    badgeClass:
      "border-emerald-700/60 bg-emerald-950/70 text-emerald-300",
    meaning: "Sheet hours match the hours you logged for that RO.",
    action: "No action needed — marked paid automatically when hours > 0.",
  },
  {
    status: "Short-paid",
    badgeClass: "border-red-700/60 bg-red-950/70 text-red-300",
    meaning: "Payroll paid fewer hours than you logged in the bay.",
    action:
      "Bring the RO #, event description, and exact hour shortage to your advisor or payroll desk.",
  },
  {
    status: "Overpaid",
    badgeClass: "border-blue-700/60 bg-blue-950/70 text-blue-300",
    meaning: "Sheet paid more hours than your log shows.",
    action:
      "Double-check for an approved supplement, extra diag time, or a mistyped line in your log.",
  },
  {
    status: "Not in log",
    badgeClass: "border-amber-700/60 bg-amber-950/70 text-amber-300",
    meaning: "Appears on the pay sheet but wasn't logged in the app yet.",
    action: "Verify the ticket is yours and use 1-tap add to record it cleanly.",
  },
  {
    status: "Not on sheet",
    badgeClass: "border-slate-600 bg-slate-800 text-slate-200",
    meaning: "Logged in your app as unpaid, but missing from this pay sheet.",
    action:
      "Confirm whether it rolled into the next period or got dropped during closeout.",
  },
] as const;

const COMPARISON_ROWS = [
  {
    method: "Capture speed in the bay",
    notebook: "Slow handwriting, easy to skip",
    spreadsheet: "Typing cells on a tiny screen",
    frm: "Photo RO scan (Pro) or 10-sec entry (Free)",
  },
  {
    method: "Carryover & past-due tracking",
    notebook: "Flipping back through old pages",
    spreadsheet: "Manual formulas & filters",
    frm: "Automatic PAST DUE & 0.00-hr badges",
  },
  {
    method: "Pay-sheet reconciliation",
    notebook: "Manual highlighters (30–60 min)",
    spreadsheet: "Error-prone copy/paste",
    frm: "Photo OCR audit in minutes (Pro) or checklist (Free)",
  },
  {
    method: "Privacy on the shop floor",
    notebook: "Visible if left open on box",
    spreadsheet: "Shows $ totals immediately",
    frm: "Dollars hidden until you tap the logo",
  },
  {
    method: "Works offline in steel bays",
    notebook: "Yes",
    spreadsheet: "Depends on app/signal",
    frm: "Yes — local-first IndexedDB storage",
  },
] as const;

const AUDIT_FAQS: FaqItem[] = [
  {
    question: "How often should flat-rate technicians audit their pay sheet?",
    answer:
      "Audit every single pay period — ideally 24 to 48 hours before payroll locks. Catching a shorted 0.5-hour ticket or dropped carryover before the check runs is much faster than asking for a retroactive adjustment two weeks later.",
  },
  {
    question: "What should I do if I find a short-paid RO on my flag sheet?",
    answer:
      "Stay factual and specific: write down (or export from Flat Rate Master) the exact RO number, date, job/event description, hours logged, hours paid, and difference. Share it with your service advisor, dispatcher, or payroll manager before cutoff.",
  },
  {
    question: "Do I need Flat Rate Master Pro to audit my paycheck?",
    answer:
      "No. Manual RO logging, pay estimates, event-level paid checkboxes in Audit, and unpaid RO .txt exports are free forever. Pro adds the AI Photo RO Scanner and Photo Pay-Sheet Audit OCR so you don't have to check off 40+ ROs by hand.",
  },
];

export default function FlatRatePayAuditPage() {
  const breadcrumbs = buildBreadcrumbJsonLd([
    { name: "Home", url: SITE_URL },
    {
      name: "Flat-Rate Pay-Sheet Audit Guide",
      url: `${SITE_URL}/flat-rate-pay-audit`,
    },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbs} />
      <JsonLd data={buildPayAuditHowToJsonLd()} />
      <JsonLd data={buildFaqJsonLd(AUDIT_FAQS)} />
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-hero-glow border-b border-slate-800/80 px-4 py-14 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-4xl space-y-6">
            <nav aria-label="Breadcrumb" className="text-xs text-slate-400">
              <Link href="/" className="hover:text-white">
                Home
              </Link>{" "}
              <span aria-hidden="true">/</span>{" "}
              <span className="text-slate-200">Pay-Sheet Audit Guide</span>
            </nav>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/40 bg-blue-950/70 px-3.5 py-1 text-xs font-semibold tracking-wide text-blue-300">
              <FileSearch className="h-3.5 w-3.5" aria-hidden="true" />
              Technician Paycheck Guide
            </span>

            <h1
              id="main-content"
              tabIndex={-1}
              className="text-3xl font-black leading-[1.1] tracking-tight text-slate-50 sm:text-5xl"
            >
              How to Audit Your Flat-Rate Pay Sheet{" "}
              <span className="text-blue-400">&amp; Catch Shorted Hours</span>
            </h1>

            <p className="max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
              To audit a flat-rate pay sheet accurately, log every Repair Order
              independently as you finish it, keep unpaid carryovers separate
              from current-period work, and compare every line on your shop&apos;s
              flag sheet against your log before payroll locks. Flagging even
              one missed 0.2-hour line item pays for a month of Pro.
            </p>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
              <CtaButton
                size="lg"
                variant="primary"
                trackLabel="audit_guide_hero"
              >
                Start 14-Day Free Trial
              </CtaButton>
              <Link
                href="/trades"
                className="inline-flex min-h-13 items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-3.5 text-base font-semibold text-slate-200 transition-colors hover:border-slate-500 hover:bg-slate-800 hover:text-white"
              >
                <span>Browse by Trade</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* 5 Common Leaks */}
        <section className="border-b border-slate-800/80 px-4 py-14 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-2xl font-black tracking-tight text-slate-50 sm:text-3xl">
              5 Common Flat-Rate Paycheck Leaks
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">
              Most missing hours aren&apos;t intentional — they happen in the
              hand-off between the bay, the service drive, and payroll.
            </p>

            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {PAY_LEAKS.map((leak) => (
                <li
                  key={leak.title}
                  className="rounded-2xl border border-slate-800 bg-slate-900 p-5"
                >
                  <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/15 text-amber-400">
                    <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-bold text-slate-50">
                    {leak.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {leak.detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 5-Step Audit Walkthrough */}
        <section className="border-b border-slate-800/80 bg-slate-900/40 px-4 py-14 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-2xl font-black tracking-tight text-slate-50 sm:text-3xl">
              The 5-Step Pay-Sheet Audit Workflow
            </h2>
            <p className="mt-2 text-sm text-slate-300 sm:text-base">
              Complete your entire pay-period check in under 5 minutes without
              spreadsheets or shop DMS access.
            </p>

            <ol className="mt-8 space-y-4">
              {AUDIT_STEPS.map((item) => (
                <li
                  key={item.step}
                  className="flex gap-4 rounded-2xl border border-slate-800 bg-slate-900 p-5"
                >
                  <span className="inline-flex h-8 shrink-0 items-center rounded-full border border-blue-500/40 bg-blue-950/80 px-3 text-xs font-bold uppercase tracking-wider text-blue-300">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-slate-50">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Discrepancy Status Reference */}
        <section className="border-b border-slate-800/80 px-4 py-14 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-2xl font-black tracking-tight text-slate-50 sm:text-3xl">
              Discrepancy Status Reference
            </h2>
            <p className="mt-2 text-sm text-slate-300 sm:text-base">
              Every line item returned by Flat Rate Master&apos;s Audit gets one
              of five clear statuses:
            </p>

            <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <thead className="border-b border-slate-800 bg-slate-950/80 text-xs uppercase tracking-wider text-slate-400">
                  <tr>
                    <th className="px-5 py-3.5 font-semibold">Status</th>
                    <th className="px-5 py-3.5 font-semibold">What It Means</th>
                    <th className="px-5 py-3.5 font-semibold">
                      Recommended Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80 text-slate-300">
                  {STATUS_ROWS.map((row) => (
                    <tr key={row.status}>
                      <td className="px-5 py-4 align-top">
                        <span
                          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${row.badgeClass}`}
                        >
                          {row.status}
                        </span>
                      </td>
                      <td className="px-5 py-4 align-top">{row.meaning}</td>
                      <td className="px-5 py-4 align-top">{row.action}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Comparison Table */}
        <section className="border-b border-slate-800/80 bg-slate-900/40 px-4 py-14 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-2xl font-black tracking-tight text-slate-50 sm:text-3xl">
              Pocket Notebook vs. Spreadsheet vs. Flat Rate Master
            </h2>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead className="border-b border-slate-800 bg-slate-950/80 text-xs uppercase tracking-wider text-slate-400">
                  <tr>
                    <th className="px-5 py-3.5 font-semibold">Category</th>
                    <th className="px-5 py-3.5 font-semibold">
                      Pocket Notebook
                    </th>
                    <th className="px-5 py-3.5 font-semibold">Spreadsheet</th>
                    <th className="px-5 py-3.5 font-semibold text-blue-300">
                      Flat Rate Master
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80 text-slate-300">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.method}>
                      <td className="px-5 py-4 font-semibold text-slate-100">
                        {row.method}
                      </td>
                      <td className="px-5 py-4">{row.notebook}</td>
                      <td className="px-5 py-4">{row.spreadsheet}</td>
                      <td className="px-5 py-4 font-medium text-emerald-300">
                        <span className="inline-flex items-start gap-2">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                            aria-hidden="true"
                          />
                          <span>{row.frm}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Trade Links */}
        <section className="border-b border-slate-800/80 px-4 py-14 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-2xl font-black tracking-tight text-slate-50 sm:text-3xl">
              Audit Workflows by Trade
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {TRADE_PAGES.map((trade) => (
                <Link
                  key={trade.slug}
                  href={`/trades/${trade.slug}`}
                  className="group rounded-2xl border border-slate-800 bg-slate-900 p-5 transition-colors hover:border-blue-500/50"
                >
                  <p className="text-base font-bold text-slate-50 group-hover:text-blue-300">
                    {trade.shortName}
                  </p>
                  <p className="mt-1.5 text-sm text-slate-300">
                    {trade.metaDescription}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-blue-400">
                    Read guide <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <FaqSection
          id="audit-faq"
          items={AUDIT_FAQS}
          heading="Pay-Sheet Audit FAQ"
          subhead="Quick answers on checking your flag sheet before payday."
        />

        {/* Final CTA */}
        <section className="bg-hero-glow border-b border-slate-800/80 px-4 py-14 text-center sm:px-6 sm:py-16">
          <div className="mx-auto max-w-2xl space-y-5">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600/15 text-blue-400">
              <ShieldCheck className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="text-3xl font-black tracking-tight text-slate-50">
              Verify Your Next Pay Sheet in Minutes.
            </h2>
            <p className="text-base text-slate-300">
              Start free forever with manual tracking, or activate your 14-day
              free Pro trial (no card required) for Photo RO Scan &amp; Photo
              Pay-Sheet Audit.
            </p>
            <div className="flex justify-center pt-1">
              <CtaButton
                size="lg"
                variant="primary"
                trackLabel="audit_guide_bottom"
              >
                Start 14-Day Free Trial
              </CtaButton>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
