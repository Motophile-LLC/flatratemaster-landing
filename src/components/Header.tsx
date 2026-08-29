import Image from "next/image";
import CtaButton from "./CtaButton";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border-color/80 bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2">
          <Image
            src="/logo.png"
            alt="Flat Rate Master logo"
            width={32}
            height={32}
            className="h-8 w-8 rounded"
          />
          <span className="text-lg font-black tracking-tight text-white">
            Flat Rate<span className="text-lime">Master</span>
          </span>
        </div>
        <CtaButton
          size="md"
          variant="lime"
          trackLabel="header_nav"
          className="hidden sm:inline-flex"
        >
          Log in with Google / Apple
        </CtaButton>
        <CtaButton
          size="md"
          variant="lime"
          trackLabel="header_nav_mobile"
          showIcon={false}
          className="sm:hidden !px-4 !py-2 !text-sm"
        >
          Log In
        </CtaButton>
      </div>
    </header>
  );
}

