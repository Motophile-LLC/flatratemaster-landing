import { Shirt } from "lucide-react";

export default function MerchCta() {
  return (
    <section className="bg-grit relative overflow-hidden border-b border-border-color/60 px-4 py-16 sm:px-6 sm:py-24">
      <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-5 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-lime/20 bg-lime/10">
          <Shirt className="h-7 w-7 text-lime" aria-hidden="true" />
        </div>
        <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
          Rep the Brand. <span className="text-lime">Grab the Gear.</span>
        </h2>
        <p className="text-lg text-white/60">
          The Motophile merch drop is live. Hoodies, tees, and shop-grade
          swagger for techs who know their worth.
        </p>
        <a
          href="https://Motophileusa.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-yellow px-6 py-4 text-base font-extrabold uppercase tracking-tight text-black shadow-[0_0_25px_rgba(255,204,0,0.35)] transition-transform duration-150 hover:scale-[1.02] hover:bg-yellow/90 active:scale-95 sm:px-8 sm:py-5 sm:text-lg"
        >
          Shop Motophile USA
        </a>
      </div>
    </section>
  );
}
