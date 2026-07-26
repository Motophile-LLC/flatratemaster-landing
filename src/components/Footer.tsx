import Image from "next/image";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="px-4 py-10 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 text-center text-sm text-white/40">
        <div className="flex items-center gap-2">
          <Image
            src="/logo.png"
            alt="Flat Rate Master logo"
            width={24}
            height={24}
            className="h-6 w-6 rounded"
          />
          <span className="font-bold text-white/60">
            Flat Rate<span className="text-lime">Master</span>
          </span>
        </div>
        <p>
          &copy; {year} Flat Rate Master. Built by techs who got tired of
          getting shorted.
        </p>
        <p className="text-xs text-white/30">By Motophile LLC</p>
      </div>
    </footer>
  );
}
