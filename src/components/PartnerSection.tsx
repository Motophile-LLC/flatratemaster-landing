import { ArrowRight, Check, Megaphone } from "lucide-react";
import { getPartnerApplyUrl, getPartnerPortalUrl } from "@/lib/constants";

const PARTNER_HIGHLIGHTS = [
  "Techs get an extended 30-day free Pro trial (no credit card required)",
  "Instant referral link, printable QR flyers & optional ready-to-post social graphics",
  "100% digital agreement & encrypted W-9 inside your private Partner Portal (commission rates unlocked upon approval)",
] as const;

export default function PartnerSection() {
  return (
    <section
      id="partners"
      className="border-b border-slate-800/80 bg-slate-950/70 px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-5xl rounded-3xl border border-emerald-700/40 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/40 p-6 sm:p-10">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-950/70 px-3.5 py-1 text-xs font-semibold tracking-wide text-emerald-300">
              <Megaphone className="h-3.5 w-3.5" aria-hidden="true" />
              Partner Program
            </span>

            <h2 className="text-3xl font-black tracking-tight text-slate-50 sm:text-4xl">
              Tool Truck Rep, Parts Driver, or Tech Creator?
            </h2>

            <p className="text-base leading-relaxed text-slate-300">
              Help flat-rate technicians on your route or in your audience
              protect their paychecks and earn recurring cash commissions &mdash;
              with zero cost, zero inventory, and 2-minute digital onboarding.
            </p>

            <ul className="space-y-2.5 pt-1 text-sm text-slate-200">
              {PARTNER_HIGHLIGHTS.map((item) => (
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

          <div className="flex flex-col gap-3 rounded-2xl border border-slate-800 bg-slate-950/80 p-6 lg:col-span-5">
            <p className="text-sm font-bold text-slate-100">
              Ready to partner with Flat Rate Master?
            </p>
            <p className="text-xs leading-relaxed text-slate-400">
              Apply in 30 seconds. Once approved, your personal referral link,
              printable QR kit, and private commission rates unlock inside your
              Partner Portal.
            </p>

            <a
              href={getPartnerApplyUrl()}
              className="mt-2 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-950/50 transition-colors hover:bg-emerald-500"
            >
              <span>Apply to Become a Partner</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={getPartnerPortalUrl()}
              className="text-center text-xs font-medium text-slate-400 transition-colors hover:text-emerald-300"
            >
              Already a partner? Open Partner Portal &rarr;
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
