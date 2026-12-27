import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Wrench } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CtaButton from "@/components/CtaButton";
import JsonLd from "@/components/JsonLd";
import {
  buildBreadcrumbJsonLd,
  SITE_URL,
  TRADE_PAGES,
} from "@/lib/seo-data";

export const metadata: Metadata = {
  title: "Supported Trades — Automotive, Diesel, Collision, Marine & Powersports",
  description:
    "Flat Rate Master works for every flat-rate trade: automotive dealerships, heavy-duty diesel, collision/auto body, marine, RV, and powersports (including Harley-Davidson JTC).",
  alternates: {
    canonical: "/trades",
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/trades`,
    title: "Supported Trades | Flat Rate Master",
    description:
      "Flat-rate RO tracking and pay-sheet auditing tailored for automotive, diesel, collision, marine, RV, and powersports technicians.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Flat Rate Master — Supported Flat-Rate Trades",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Supported Trades | Flat Rate Master",
    description:
      "Built for flat-rate techs across auto, diesel, collision, marine, RV, and powersports.",
    images: ["/twitter-image"],
  },
};

export default function TradesIndexPage() {
  const breadcrumbs = buildBreadcrumbJsonLd([
    { name: "Home", url: SITE_URL },
    { name: "Supported Trades", url: `${SITE_URL}/trades` },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbs} />
      <Header />
      <main className="flex-1">
        <section className="bg-hero-glow border-b border-slate-800/80 px-4 py-14 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-5xl">
            <nav aria-label="Breadcrumb" className="text-xs text-slate-400">
              <Link href="/" className="hover:text-white">
                Home
              </Link>{" "}
              <span aria-hidden="true">/</span>{" "}
              <span className="text-slate-200">Trades</span>
            </nav>

            <span className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-blue-500/40 bg-blue-950/70 px-3.5 py-1 text-xs font-semibold tracking-wide text-blue-300">
              <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
              Every Flat-Rate Trade
            </span>

            <h1
              id="main-content"
              tabIndex={-1}
              className="mt-4 text-3xl font-black tracking-tight text-slate-50 sm:text-5xl"
            >
              Built for Every Bay That Pays Flat Rate.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Whether you flag warranty lines in a dealership, turn big-hour
              diesel tickets, chase collision supplements, or wrench on boats,
              RVs, and motorcycles, Flat Rate Master protects your paycheck.
            </p>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {TRADE_PAGES.map((trade) => (
                <Link
                  key={trade.slug}
                  href={`/trades/${trade.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900 p-6 transition-colors hover:border-blue-500/50"
                >
                  <div>
                    <h2 className="text-xl font-bold text-slate-50 group-hover:text-blue-300">
                      {trade.name}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      {trade.heroSubhead}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-400">
                    Explore {trade.shortName} workflow
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>

            <div className="mt-12 flex flex-col items-start gap-4 rounded-2xl border border-slate-800 bg-slate-900/80 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-50">
                  Not sure where to start?
                </h2>
                <p className="mt-1 text-sm text-slate-300">
                  Read the step-by-step pay-sheet audit guide or jump right in
                  with a 14-day free Pro trial.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/flat-rate-pay-audit"
                  className="inline-flex min-h-11 items-center rounded-xl border border-slate-700 bg-slate-800 px-4 py-2 text-sm font-semibold text-slate-100 hover:bg-slate-700"
                >
                  Pay Audit Guide
                </Link>
                <CtaButton
                  size="md"
                  variant="primary"
                  trackLabel="trades_index"
                >
                  Start Free Trial
                </CtaButton>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
