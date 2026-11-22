import CtaButton from "./CtaButton";

export default function FinalCta() {
  return (
    <section className="bg-hero-glow relative overflow-hidden border-b border-slate-800/80 px-4 py-16 text-center sm:px-6 sm:py-20">
      <div className="relative mx-auto max-w-2xl">
        <h2 className="text-3xl font-black tracking-tight text-slate-50 sm:text-4xl">
          Stop Guessing on Payday.
        </h2>
        <p className="mt-4 text-base text-slate-300 sm:text-lg">
          Sign in with Google or Apple, add Flat Rate Master to your home
          screen, and try Pro free for 14 days.
        </p>
        <div className="mt-8 flex justify-center">
          <CtaButton size="lg" variant="primary" trackLabel="final_cta">
            Start 14-Day Free Trial
          </CtaButton>
        </div>
      </div>
    </section>
  );
}
