import {
  Camera,
  Cloud,
  Cpu,
  FileCheck2,
  ShieldCheck,
  Wrench,
} from "lucide-react";

type TierBadge = "Pro" | "Free" | "Free + Pro";

const BADGE_STYLE: Record<TierBadge, string> = {
  Pro: "border-blue-500/40 bg-blue-950/80 text-blue-300",
  Free: "border-emerald-600/50 bg-emerald-950/70 text-emerald-300",
  "Free + Pro": "border-slate-600 bg-slate-800 text-slate-200",
};

const FEATURES: Array<{
  icon: typeof Camera;
  tier: TierBadge;
  title: string;
  description: string;
}> = [
  {
    icon: Camera,
    tier: "Pro",
    title: "Photo RO Scanner",
    description:
      "Snap up to 5 pages of a paper RO. Auto-crops, handles handwriting and shop lighting, and extracts RO #, vehicle, VIN, events, and labor lines in seconds.",
  },
  {
    icon: FileCheck2,
    tier: "Pro",
    title: "Photo Pay-Sheet Audit",
    description:
      "Photograph your shop's pay summary sheet (auto-rotates sideways pages) and automatically catch short-paid, overpaid, or missing ROs against your log.",
  },
  {
    icon: Cpu,
    tier: "Pro",
    title: "AI Diagnostic Assistant",
    description:
      "Enter or scan a 17-character VIN for NHTSA decode, active recalls, TSB search, step-by-step test trees, recent RO import, and hands-free voice input.",
  },
  {
    icon: Cloud,
    tier: "Free + Pro",
    title: "Local-First + Encrypted Cloud Backup",
    description:
      "Your ROs live on your phone first — fast offline in the bay and completely separate from shop servers. Export free JSON backups anytime, or turn on Pro automatic daily AES-256 encrypted cloud backups.",
  },
  {
    icon: ShieldCheck,
    tier: "Free",
    title: "Private Pay & Unpaid RO Tracking",
    description:
      "Supports Weekly, Bi-weekly, Semi-monthly, and Monthly pay cycles, tags past-due unpaid ROs, exports a .txt unpaid summary, and hides dollar totals until you tap the logo.",
  },
  {
    icon: Wrench,
    tier: "Free",
    title: "Bonus: Harley-Davidson JTC Labor Search",
    description:
      "Wrenching on Harley-Davidson? Look up 2000–2025 Warranty (WR) and Customer Pay (CP) JTC labor times by year, model family, and system right inside the app, plus quick tool-truck links.",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="border-b border-slate-800/80 px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-black tracking-tight text-slate-50 sm:text-4xl">
            Built for the Bay, Not the Office
          </h2>
          <p className="mt-3 text-base text-slate-300 sm:text-lg">
            Fast local-first tracking that works with weak bay Wi-Fi, plus Pro
            AI tools that save time every pay period.
          </p>
        </div>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, tier, title, description }) => (
            <li
              key={title}
              className="flex flex-col rounded-2xl border border-slate-800 bg-slate-900 p-6 transition-colors hover:border-blue-500/40"
            >
              <div className="mb-4 flex items-center justify-between gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600/15 text-blue-400">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${BADGE_STYLE[tier]}`}
                >
                  {tier}
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-50">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
