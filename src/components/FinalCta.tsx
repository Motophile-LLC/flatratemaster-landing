import CtaButton from "./CtaButton";

export default function FinalCta() {
  return (
    <section className="bg-grit relative overflow-hidden border-b border-border-color/60 px-4 py-16 text-center sm:px-6 sm:py-24">
      <div className="relative mx-auto max-w-2xl">
        <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
          Your Hours. Your Data.{" "}
          <span className="text-lime">Your Money.</span>
        </h2>
        <p className="mt-4 text-lg text-white/60">
          It takes one Google or Apple login to start tracking what the house owes
          you. No paperwork. No shop buy-in required.
        </p>
        <div className="mt-8 flex justify-center">
          <CtaButton size="lg" variant="lime" trackLabel="final_cta">
            Reclaim Your Pay &ndash; Log in with Google / Apple
          </CtaButton>
        </div>
      </div>
    </section>
  );
}

