import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Wrench,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CtaButton from "@/components/CtaButton";
import FaqSection from "@/components/FaqSection";
import JsonLd from "@/components/JsonLd";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  getTradeBySlug,
  SITE_URL,
  TRADE_PAGES,
} from "@/lib/seo-data";

interface TradePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return TRADE_PAGES.map((trade) => ({ slug: trade.slug }));
}

export async function generateMetadata({
  params,
}: TradePageProps): Promise<Metadata> {
  const { slug } = await params;
  const trade = getTradeBySlug(slug);
  if (!trade) return {};

  return {
    title: trade.metaTitle,
    description: trade.metaDescription,
    keywords: trade.keywords,
    alternates: {
      canonical: `/trades/${trade.slug}`,
    },
    openGraph: {
      type: "website",
      url: `${SITE_URL}/trades/${trade.slug}`,
      title: `${trade.metaTitle} | Flat Rate Master`,
      description: trade.metaDescription,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: `${trade.metaTitle} — Flat Rate Master`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: trade.metaTitle,
      description: trade.metaDescription,
      images: ["/twitter-image"],
    },
  };
}

export default async function TradePage({ params }: TradePageProps) {
  const { slug } = await params;
  const trade = getTradeBySlug(slug);
  if (!trade) {
    notFound();
  }

  const breadcrumbs = buildBreadcrumbJsonLd([
    { name: "Home", url: SITE_URL },
    { name: "Trades", url: `${SITE_URL}/trades` },
    { name: trade.name, url: `${SITE_URL}/trades/${trade.slug}` },
  ]);

  const siblingTrades = TRADE_PAGES.filter((t) => t.slug !== trade.slug);

  return (
    <>
      <JsonLd data={breadcrumbs} />
      <JsonLd data={buildFaqJsonLd(trade.faqs)} />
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
              <Link href="/trades" className="hover:text-white">
                Trades
              </Link>{" "}
              <span aria-hidden="true">/</span>{" "}
              <span className="text-slate-200">{trade.shortName}</span>
            </nav>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/40 bg-blue-950/70 px-3.5 py-1 text-xs font-semibold tracking-wide text-blue-300">
              <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
              {trade.name}
            </span>

            <h1
              id="main-content"
              tabIndex={-1}
              className="text-3xl font-black leading-[1.1] tracking-tight text-slate-50 sm:text-5xl"
            >
              {trade.heroHeadline}
            </h1>

            <p className="max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {trade.heroSubhead}
            </p>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
              <CtaButton
                size="lg"
                variant="primary"
                trackLabel={`trade_${trade.slug}_hero`}
              >
                Start 14-Day Free Trial
              </CtaButton>
              <Link
                href="/flat-rate-pay-audit"
                className="inline-flex min-h-13 items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-3.5 text-base font-semibold text-slate-200 transition-colors hover:border-slate-500 hover:bg-slate-800 hover:text-white"
              >
                <span>Pay-Sheet Audit Guide</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* Pain Points */}
        <section className="border-b border-slate-800/80 px-4 py-14 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-2xl font-black tracking-tight text-slate-50 sm:text-3xl">
              Where {trade.shortName} Techs Lose Flat-Rate Hours
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {trade.painPoints.map((point) => (
                <div
                  key={point.title}
                  className="rounded-2xl border border-slate-800 bg-slate-900 p-5"
                >
                  <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/15 text-amber-400">
                    <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-bold text-slate-50">
                    {point.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {point.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Workflow Highlights */}
        <section className="border-b border-slate-800/80 bg-slate-900/40 px-4 py-14 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-2xl font-black tracking-tight text-slate-50 sm:text-3xl">
              How Flat Rate Master Works in Your Bay
            </h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {trade.workflowHighlights.map((item) => (
                <li
                  key={item.title}
                  className="flex items-start gap-3 rounded-2xl border border-slate-800 bg-slate-900 p-5"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400"
                    aria-hidden="true"
                  />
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
            </ul>
          </div>
        </section>

        {/* Optional Trade Add-on (e.g., Harley-Davidson JTC) */}
        {trade.extraSection && (
          <section className="border-b border-slate-800/80 px-4 py-14 sm:px-6 sm:py-16">
            <div className="mx-auto max-w-4xl rounded-3xl border border-emerald-700/40 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/35 p-6 sm:p-10">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-950/70 px-3 py-1 text-xs font-semibold text-emerald-300">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {trade.extraSection.badge}
              </span>
              <h2 className="mt-4 text-2xl font-black tracking-tight text-slate-50 sm:text-3xl">
                {trade.extraSection.heading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                {trade.extraSection.body}
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-slate-200">
                {trade.extraSection.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <FaqSection
          id={`trade-${trade.slug}-faq`}
          items={trade.faqs}
          heading={`${trade.shortName} Tech FAQ`}
          subhead={`Common questions from ${trade.shortName.toLowerCase()} flat-rate technicians.`}
        />

        {/* Other Trades */}
        <section className="border-b border-slate-800/80 px-4 py-12 sm:px-6 sm:py-14">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-xl font-black text-slate-50">
              Other Supported Trades
            </h2>
            <div className="mt-5 flex flex-wrap gap-3">
              {siblingTrades.map((other) => (
                <Link
                  key={other.slug}
                  href={`/trades/${other.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-blue-500/50 hover:text-white"
                >
                  <span>{other.shortName}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="bg-hero-glow border-b border-slate-800/80 px-4 py-14 text-center sm:px-6 sm:py-16">
          <div className="mx-auto max-w-2xl space-y-4">
            <h2 className="text-3xl font-black tracking-tight text-slate-50">
              Ready to Audit Your Next Paycheck?
            </h2>
            <p className="text-base text-slate-300">
              Manual tracking is free forever. Try Pro free for 14 days with no
              credit card required.
            </p>
            <div className="flex justify-center pt-2">
              <CtaButton
                size="lg"
                variant="primary"
                trackLabel={`trade_${trade.slug}_bottom`}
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
