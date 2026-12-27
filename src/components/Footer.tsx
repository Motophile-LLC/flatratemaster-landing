import Image from "next/image";
import Link from "next/link";
import {
  APP_URL,
  getPartnerApplyUrl,
  getPartnerPortalUrl,
  getSignInUrl,
  MOTOPHILE_MERCH_URL,
} from "@/lib/constants";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 px-4 py-10 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex items-center gap-2.5">
          <Image
            src="/logo.png"
            alt="Flat Rate Master logo"
            width={28}
            height={28}
            className="h-7 w-7 rounded-md object-contain"
          />
          <div className="text-sm">
            <span className="font-bold text-slate-200">
              Flat Rate <span className="text-blue-400">Master</span>
            </span>
            <p className="text-xs text-slate-400">
              &copy; {year} Flat Rate Master &middot; By Motophile LLC
            </p>
          </div>
        </div>

        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-slate-300"
        >
          <a href={APP_URL} className="transition-colors hover:text-white">
            Open App
          </a>
          <a
            href={getSignInUrl()}
            className="transition-colors hover:text-white"
          >
            Sign In
          </a>
          <Link
            href="/#how-it-works"
            className="transition-colors hover:text-white"
          >
            How It Works
          </Link>
          <Link
            href="/flat-rate-pay-audit"
            className="transition-colors hover:text-white"
          >
            Pay Audit Guide
          </Link>
          <Link href="/trades" className="transition-colors hover:text-white">
            Trades
          </Link>
          <Link href="/#pricing" className="transition-colors hover:text-white">
            Pricing
          </Link>
          <Link href="/#faq" className="transition-colors hover:text-white">
            FAQ
          </Link>
          <a
            href={getPartnerApplyUrl()}
            className="font-semibold text-emerald-400 transition-colors hover:text-emerald-300"
          >
            Become a Partner
          </a>
          <a
            href={getPartnerPortalUrl()}
            className="transition-colors hover:text-white"
          >
            Partner Portal
          </a>
          <a
            href={`${APP_URL}/privacy`}
            className="transition-colors hover:text-white"
          >
            Privacy
          </a>
          <a
            href={`${APP_URL}/terms`}
            className="transition-colors hover:text-white"
          >
            Terms
          </a>
          <a
            href={`${APP_URL}/refund`}
            className="transition-colors hover:text-white"
          >
            Refund Policy
          </a>
          <a
            href={MOTOPHILE_MERCH_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            Motophile USA Merch
          </a>
        </nav>
      </div>
    </footer>
  );
}
