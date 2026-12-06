import { Check } from "lucide-react";
import CtaButton from "./CtaButton";

const FREE_FEATURES = [
  "Manual RO logging & searchable RO History",
  "Pay Period & private Pay Estimates",
  "Manual Pay Audit checkboxes & Unpaid RO .txt export",
  "Manual JSON Backup & Restore",
  "Tool distributor links & optional trade tools in Settings",
] as const;

const PRO_FEATURES = [
  "Everything in Free, plus:",
  "Photo RO Scanner (up to 5 pages per ticket)",
  "Photo Pay-Sheet Audit with instant discrepancy detection",
  "AI Diag (VIN decode, recalls, TSBs, photo & voice)",
  "Automatic daily Encrypted Cloud Backup (Merge or Replace restore)",
  "Referral rewards (refer 3 paying techs = 3 months free, 6 = 1 year free)",
] as const;

const PRO_PLANS = [
  {
    name: "Monthly",
    price: "$7.99",
    cadence: "/ month",
    subtext: "Flexible month-to-month",
    badge: null,
    highlight: false,
  },
  {
    name: "Quarterly",
    price: "$18.00",
    cadence: "/ 3 months",
    subtext: "$6.00/mo",
    badge: "Most Popular",
    highlight: true,
  },
  {
    name: "Yearly",
    price: "$60.00",
    cadence: "/ year",
    subtext: "$5.00/mo",
    badge: "Best Value",
    highlight: false,
  },
] as const;

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="border-b border-slate-800/80 px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-black tracking-tight text-slate-50 sm:text-4xl">
            Start Free. Try Pro Free for 14 Days.
          </h2>
          <p className="mt-3 text-base text-slate-300 sm:text-lg">
            No credit card required to start your 14-day Pro trial. Keep all
            manual tracking free forever &mdash; your local ROs stay on your
            phone either way.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* Free Tier */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900 p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xl font-bold text-slate-50">
                  Free Forever
                </h3>
                <span className="rounded-full border border-emerald-600/50 bg-emerald-950/70 px-3 py-0.5 text-xs font-semibold text-emerald-300">
                  No Card Needed
                </span>
              </div>

              <div className="mt-4 flex items-baseline gap-2 tabular-nums">
                <span className="text-4xl font-black text-slate-50">$0</span>
                <span className="text-sm text-slate-400">forever</span>
              </div>

              <p className="mt-2 text-sm text-slate-300">
                Everything you need to track ROs manually and verify your pay
                periods on your own device.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-slate-200">
                {FREE_FEATURES.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <CtaButton
                variant="secondary"
                size="md"
                showIcon={false}
                trackLabel="pricing_free"
                className="w-full"
              >
                Start Free
              </CtaButton>
            </div>
          </div>

          {/* Pro Tier */}
          <div className="flex flex-col justify-between rounded-2xl border-2 border-blue-500/80 bg-slate-900 p-6 shadow-xl shadow-blue-950/30 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xl font-bold text-slate-50">
                  Flat Rate Master Pro
                </h3>
                <span className="rounded-full bg-blue-600 px-3 py-1 text-xs font-bold text-white">
                  14-Day Free Trial
                </span>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {PRO_PLANS.map((plan) => (
                  <div
                    key={plan.name}
                    className={`relative rounded-xl border p-3.5 tabular-nums ${
                      plan.highlight
                        ? "border-blue-500 bg-blue-950/40"
                        : "border-slate-700/80 bg-slate-950/70"
                    }`}
                  >
                    {plan.badge && (
                      <span
                        className={`inline-block rounded-full px-2 py-0.5 text-[11px] font-bold ${
                          plan.highlight
                            ? "bg-blue-600 text-white"
                            : "border border-slate-600 bg-slate-800 text-slate-200"
                        }`}
                      >
                        {plan.badge}
                      </span>
                    )}
                    <p className="mt-1.5 text-sm font-semibold text-slate-200">
                      {plan.name}
                    </p>
                    <p className="mt-1 flex items-baseline gap-1">
                      <span className="text-2xl font-black text-white">
                        {plan.price}
                      </span>
                      <span className="text-xs text-slate-400">
                        {plan.cadence}
                      </span>
                    </p>
                    <p className="mt-1 text-xs font-medium text-blue-300">
                      {plan.subtext}
                    </p>
                  </div>
                ))}
              </div>

              <ul className="mt-6 space-y-2.5 text-sm text-slate-200">
                {PRO_FEATURES.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 space-y-2.5">
              <CtaButton
                variant="primary"
                size="lg"
                trackLabel="pricing_pro"
                className="w-full"
              >
                Start 14-Day Free Pro Trial
              </CtaButton>
              <p className="text-center text-xs text-slate-300">
                Catching one missed 0.2-hour line item pays for a month of Pro.
                Cancel anytime.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
