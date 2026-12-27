import { FAQ_ITEMS, type FaqItem } from "@/lib/seo-data";

interface FaqSectionProps {
  items?: FaqItem[];
  heading?: string;
  subhead?: string;
  id?: string;
}

export default function FaqSection({
  items = FAQ_ITEMS,
  heading = "Frequently Asked Questions",
  subhead = "Straight answers on pricing, pay-sheet auditing, phone install, privacy, and supported trades.",
  id = "faq",
}: FaqSectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="border-b border-slate-800/80 bg-slate-900/40 px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-4xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id={headingId}
            className="text-3xl font-black tracking-tight text-slate-50 sm:text-4xl"
          >
            {heading}
          </h2>
          <p className="mt-3 text-base text-slate-300 sm:text-lg">{subhead}</p>
        </div>

        <div className="mt-10 space-y-3">
          {items.map((item) => (
            <details
              key={item.question}
              className="faq-details group rounded-2xl border border-slate-800 bg-slate-900 transition-colors open:border-blue-500/40"
            >
              <summary className="px-5 py-4 text-left text-base font-bold text-slate-100 hover:text-white sm:px-6 sm:py-5">
                <span>{item.question}</span>
              </summary>
              <div className="px-5 pb-5 pl-11 text-sm leading-relaxed text-slate-300 sm:px-6 sm:pb-6 sm:pl-12 sm:text-base">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
