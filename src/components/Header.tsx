import Image from "next/image";
import Link from "next/link";
import CtaButton from "./CtaButton";
import { getSignInUrl } from "@/lib/constants";

const NAV_LINKS = [
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Features", href: "/#features" },
  { label: "Pay Audit Guide", href: "/flat-rate-pay-audit" },
  { label: "Pricing", href: "/#pricing" },
  { label: "FAQ", href: "/#faq" },
  { label: "Partners", href: "/#partners" },
] as const;

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 rounded-lg py-1"
        >
          <Image
            src="/logo.png"
            alt="Flat Rate Master logo"
            width={36}
            height={36}
            priority
            className="h-9 w-9 rounded-lg object-contain"
          />
          <span className="text-lg font-extrabold tracking-tight text-slate-50">
            Flat Rate <span className="text-blue-400">Master</span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-5 lg:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-1 py-1.5 text-sm font-medium text-slate-300 transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={getSignInUrl()}
            className="hidden min-h-11 items-center rounded-xl px-3 py-2 text-sm font-semibold text-slate-300 transition-colors hover:bg-slate-900 hover:text-white sm:inline-flex"
          >
            Sign In
          </a>
          <CtaButton
            size="md"
            variant="primary"
            showIcon={false}
            trackLabel="header_nav"
          >
            Start Free Trial
          </CtaButton>
        </div>
      </div>
    </header>
  );
}
