import CtaButton from "./CtaButton";

export default function Hero() {
  return (
    <section className="bg-grit relative overflow-hidden border-b border-border-color/60 px-4 py-16 sm:px-6 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 1px, transparent 12px)",
        }}
      />
      <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-6 text-center">
        <span className="rounded-full border border-lime/40 bg-lime/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-lime">
          Built by techs, for techs
        </span>

        <h1 className="text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl">
          Stop Letting The House{" "}
          <span className="text-yellow text-shadow-glow-yellow">Steal</span>{" "}
          Your Flagged Hours.
        </h1>

        <p className="max-w-2xl text-lg text-white/70 sm:text-xl">
          100% Local-First RO Tracker &amp; Vision AI. Stored on your phone.
          Zero corporate spyware&mdash;the desk can&apos;t see your data.
        </p>

        <div className="mt-2 flex flex-col items-center gap-3">
          <CtaButton size="lg" variant="lime" trackLabel="hero_primary">
            Reclaim Your Pay &ndash; Log in with Google / Apple
          </CtaButton>
          <span className="text-xs text-white/40">
            No credit card. No shop admin approval. Just your Google or Apple account.
          </span>
        </div>
      </div>
    </section>
  );
}

