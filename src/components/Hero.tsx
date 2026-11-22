import Image from "next/image";
import {
  AlertTriangle,
  CheckCircle2,
  EyeOff,
  Info,
  Smartphone,
} from "lucide-react";
import CtaButton from "./CtaButton";

const SAMPLE_AUDIT_ROWS = [
  {
    ro: "RO #48219",
    detail: "3.5 hrs flagged",
    badge: "Match",
    tone: "emerald" as const,
    Icon: CheckCircle2,
  },
  {
    ro: "RO #48224",
    detail: "Logged 4.2h · Sheet 3.0h",
    badge: "Short -1.2h",
    tone: "red" as const,
    Icon: AlertTriangle,
  },
  {
    ro: "RO #48231",
    detail: "1.8 hrs logged",
    badge: "Not on sheet",
    tone: "amber" as const,
    Icon: Info,
  },
];

const BADGE_CLASSES = {
  emerald: "border-emerald-700/60 bg-emerald-950/70 text-emerald-300",
  red: "border-red-700/60 bg-red-950/70 text-red-300",
  amber: "border-amber-700/60 bg-amber-950/70 text-amber-300",
} as const;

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
            for auto, diesel, and powersports techs.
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
          <figure className="mx-auto max-w-md rounded-3xl border border-slate-700/80 bg-slate-900 p-4 shadow-2xl shadow-slate-950/80 sm:p-5">
            <figcaption className="sr-only">
              Preview of the Flat Rate Master mobile app showing a current pay
              period summary of 18 ROs and 46.5 hours alongside a pay sheet
              audit flagging a 1.2 hour shortage.
            </figcaption>

            <div aria-hidden="true" className="space-y-4">
              {/* App top bar */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Image
                    src="/logo.png"
                    alt=""
                    width={24}
                    height={24}
                    className="h-6 w-6 rounded-md object-contain"
                  />
                  <span className="text-sm font-bold text-slate-100">
                    Flat Rate Master
                  </span>
                </div>
                <span className="rounded-full border border-blue-500/40 bg-blue-600/20 px-2.5 py-0.5 text-xs font-semibold text-blue-300">
                  Pro Trial
                </span>
              </div>

              {/* Blue Pay Period Card */}
              <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 p-4 text-white shadow-lg shadow-blue-950/50">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-blue-100">
                    Current Pay Period
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-slate-950/35 px-2.5 py-0.5 text-[11px] font-medium text-blue-100">
                    <EyeOff className="h-3 w-3" />
                    Pay hidden
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-3 tabular-nums">
                  <div className="rounded-xl bg-slate-950/25 p-3">
                    <p className="text-xs text-blue-100">ROs Logged</p>
                    <p className="mt-0.5 text-2xl font-black text-white">18</p>
                  </div>
                  <div className="rounded-xl bg-slate-950/25 p-3">
                    <p className="text-xs text-blue-100">Paid Hours</p>
                    <p className="mt-0.5 text-2xl font-black text-white">
                      46.5 hrs
                    </p>
                  </div>
                </div>

                <p className="mt-2.5 text-xs text-blue-100">
                  Dollar pay stays hidden in the bay &mdash; tap logo to peek
                </p>
              </div>

              {/* Pay Sheet Audit Preview */}
              <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-3.5">
                <div className="mb-2.5 flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                    Pay Sheet Audit
                  </span>
                  <span className="text-xs font-medium text-slate-400">
                    Sheet vs. Log
                  </span>
                </div>

                <div className="space-y-2 tabular-nums">
                  {SAMPLE_AUDIT_ROWS.map(({ ro, detail, badge, tone, Icon }) => (
                    <div
                      key={ro}
                      className="flex items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-900/90 px-3 py-2"
                    >
                      <div className="min-w-0">
                        <p className="font-mono text-xs font-bold text-slate-100">
                          {ro}
                        </p>
                        <p className="truncate text-xs text-slate-400">
                          {detail}
                        </p>
                      </div>
                      <span
                        className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-semibold ${BADGE_CLASSES[tone]}`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        <span>{badge}</span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
