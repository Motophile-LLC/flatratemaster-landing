import { Smartphone } from "lucide-react";
import CtaButton from "./CtaButton";
import HeroVideo from "./HeroVideo";

export default function Hero() {
  return (
    <section className="bg-hero-glow relative overflow-hidden border-b border-slate-800/80 px-4 py-14 sm:px-6 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col items-start gap-6 lg:col-span-7">
          <span className="inline-flex items-center rounded-full border border-blue-500/40 bg-blue-950/70 px-3.5 py-1 text-xs font-semibold tracking-wide text-blue-300">
            Built for Flat-Rate Technicians
          </span>

          <h1
            id="main-content"
            tabIndex={-1}
            className="text-4xl font-black leading-[1.08] tracking-tight text-slate-50 sm:text-5xl lg:text-[3.4rem]"
          >
            Track Every Flagged Hour.{" "}
            <span className="text-blue-400">Catch Every Shorted Paycheck.</span>
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Snap a photo of your RO in seconds, track your pay period privately
            on your phone, and audit your shop pay sheet before payday. Built
            for auto, diesel, collision, marine, RV, and powersports techs.
          </p>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
            <CtaButton size="lg" variant="primary" trackLabel="hero_primary">
              Start 14-Day Free Trial
            </CtaButton>
            <a
              href="#install"
              className="inline-flex min-h-13 items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-3.5 text-base font-semibold text-slate-200 transition-colors hover:border-slate-500 hover:bg-slate-800 hover:text-white"
            >
              <Smartphone className="h-5 w-5 text-blue-400" aria-hidden="true" />
              <span>How to Install on Phone</span>
            </a>
          </div>

          <p className="text-sm text-slate-300">
            14-day free Pro trial &middot; No credit card required &middot;
            Manual tracking free forever &middot; iPhone &amp; Android
          </p>
        </div>

        <div className="lg:col-span-5">
          <HeroVideo />
        </div>
      </div>
    </section>
  );
}
