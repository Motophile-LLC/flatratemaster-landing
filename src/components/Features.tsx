import { ScanLine, Calculator, ShieldOff } from "lucide-react";

const FEATURES = [
  {
    icon: ScanLine,
    title: "Vision AI RO Scanner (Google Gemini)",
    description:
      "Instant scanning for paper ROs. Reads greasy thumbprints, sloppy handwriting, and bad bay lighting to log your hours in 2 seconds.",
  },
  {
    icon: Calculator,
    title: "Pay Period Audit & Calculator",
    description:
      "Aggregates daily/weekly flagged hours against expected pay to stop paycheck shorting before payroll hits.",
  },
  {
    icon: ShieldOff,
    title: "100% Local-First Architecture",
    description:
      "Stored on your physical phone (IndexedDB). Zero cloud servers storing your work. Service managers and shop owners CANNOT see your hours.",
  },
];

export default function Features() {
  return (
    <section className="border-b border-border-color/60 px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
            Built For The Bay, Not The Boardroom
          </h2>
          <p className="mt-3 text-white/60">
            Every feature exists for one reason: making sure you get paid for
            every hour you flagged.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-2xl border border-border-color bg-surface p-6 transition-colors hover:border-lime/40"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-lime/10">
                <Icon className="h-6 w-6 text-lime" strokeWidth={2} />
              </div>
              <h3 className="mb-2 text-lg font-bold text-white">{title}</h3>
              <p className="text-sm leading-relaxed text-white/60">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
