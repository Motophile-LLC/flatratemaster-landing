import { AlertTriangle, Camera, CheckCircle2, EyeOff } from "lucide-react";

const STEPS = [
  {
    step: "Step 1",
    title: "Snap or Log Each RO",
    description:
      "Tap + New to snap up to 5 pages of a paper work order (Pro) so AI fills the RO #, customer, vehicle, VIN, events, and flat-rate hours automatically — or log hours manually in seconds (Free forever).",
    previewLabel: "Photo RO Scan",
    preview: (
      <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-950 p-3">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-xs font-bold text-slate-100">
            RO #48224
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-700/60 bg-emerald-950/70 px-2 py-0.5 text-[11px] font-semibold text-emerald-300">
            <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
            Saved on phone
          </span>
        </div>
        <p className="text-xs text-slate-300">
          Front Brakes &amp; Rotors &middot;{" "}
          <span className="font-mono font-semibold text-blue-300">2.5 hrs</span>
        </p>
      </div>
    ),
    Icon: Camera,
  },
  {
    step: "Step 2",
    title: "Watch Your Pay Period Add Up Privately",
    description:
      "See your current pay-period ROs, paid hours, and past-due unpaid tickets at a glance. Dollar estimates stay hidden on the Home screen until you tap the logo, so you can show your phone in the shop privately.",
    previewLabel: "Home Summary",
    preview: (
      <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-950 p-3 tabular-nums">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-slate-100">
            18 ROs &middot; 46.5 hrs
          </span>
          <span className="inline-flex items-center gap-1 text-blue-300">
            <EyeOff className="h-3 w-3" aria-hidden="true" />
            Tap logo for $
          </span>
        </div>
        <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-700/60 bg-amber-950/70 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
          Past Due: 1 unpaid RO
        </div>
      </div>
    ),
    Icon: EyeOff,
  },
  {
    step: "Step 3",
    title: "Audit Your Pay Sheet on Payday",
    description:
      "Check off paid events manually (Free) or photograph your shop's pay summary sheet (Pro). Flat Rate Master compares every line against your log and flags Match, Short-paid, Overpaid, Not in log, and Not on sheet.",
    previewLabel: "Discrepancy Alert",
    preview: (
      <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-950 p-3 tabular-nums">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-xs font-bold text-slate-100">
            RO #48224
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-red-700/60 bg-red-950/70 px-2 py-0.5 text-[11px] font-semibold text-red-300">
            <AlertTriangle className="h-3 w-3" aria-hidden="true" />
            Short-paid -1.2 hrs
          </span>
        </div>
        <p className="text-xs text-slate-300">
          Bring discrepancy to service desk before payroll closes
        </p>
      </div>
    ),
    Icon: AlertTriangle,
  },
] as const;

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="border-b border-slate-800/80 bg-slate-900/40 px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-black tracking-tight text-slate-50 sm:text-4xl">
            How It Works in the Bay
          </h2>
          <p className="mt-3 text-base text-slate-300 sm:text-lg">
            Three steps from paper RO to verified paycheck &mdash; no
            spreadsheets, no shop buy-in.
          </p>
        </div>

        <ol className="mt-12 grid gap-6 lg:grid-cols-3">
          {STEPS.map(({ step, title, description, preview, Icon }) => (
            <li
              key={step}
              className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900 p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center rounded-full border border-blue-500/40 bg-blue-950/80 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-300">
                    {step}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600/15 text-blue-400">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>

                <h3 className="mt-4 text-xl font-bold text-slate-50">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {description}
                </p>
              </div>

              <div className="mt-6">{preview}</div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
