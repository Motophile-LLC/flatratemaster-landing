import { Smartphone } from "lucide-react";
import AppleIcon from "./AppleIcon";
import CtaButton from "./CtaButton";

const IOS_STEPS = [
  <>
    Open <span className="font-mono text-slate-100">app.flatratemaster.com</span>{" "}
    in <strong className="text-white">Safari</strong> (Apple requires Safari for
    home-screen install).
  </>,
  <>
    Sign in with <strong className="text-white">Apple</strong> or{" "}
    <strong className="text-white">Google</strong> &mdash; no password to
    remember.
  </>,
  <>
    Tap the <strong className="text-white">Share</strong> button (square with up
    arrow) &rarr; <strong className="text-white">Add to Home Screen</strong>{" "}
    &rarr; <strong className="text-white">Add</strong>.
  </>,
];

const ANDROID_STEPS = [
  <>
    Open <span className="font-mono text-slate-100">app.flatratemaster.com</span>{" "}
    in <strong className="text-white">Chrome</strong>.
  </>,
  <>
    Sign in with <strong className="text-white">Google</strong> &mdash; no
    password to remember.
  </>,
  <>
    Tap the <strong className="text-white">3-dot Menu</strong> &rarr;{" "}
    <strong className="text-white">Install app</strong> (or{" "}
    <strong className="text-white">Add to Home screen</strong>) &rarr;{" "}
    <strong className="text-white">Install</strong>.
  </>,
];

export default function InstallGuide() {
  return (
    <section
      id="install"
      className="border-b border-slate-800/80 bg-slate-900/40 px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-black tracking-tight text-slate-50 sm:text-4xl">
            Add It to Your Phone in 30 Seconds
          </h2>
          <p className="mt-3 text-base text-slate-300 sm:text-lg">
            Installs straight to your home screen as a full-screen app &mdash;
            no App Store or Google Play download required.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {/* iPhone & iPad */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex items-center justify-between gap-3 border-b border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-800 text-slate-100">
                  <AppleIcon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-50">
                  iPhone &amp; iPad
                </h3>
              </div>
              <span className="rounded-full border border-blue-500/40 bg-blue-950/80 px-3 py-0.5 text-xs font-semibold text-blue-300">
                Use Safari
              </span>
            </div>

            <ol className="mt-5 space-y-3.5 text-sm leading-relaxed text-slate-300">
              {IOS_STEPS.map((content, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-slate-700 bg-slate-800 text-xs font-bold text-blue-300">
                    {idx + 1}
                  </span>
                  <span>{content}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Android */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex items-center justify-between gap-3 border-b border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-950/80 text-emerald-300">
                  <Smartphone className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-slate-50">Android</h3>
              </div>
              <span className="rounded-full border border-emerald-600/50 bg-emerald-950/70 px-3 py-0.5 text-xs font-semibold text-emerald-300">
                Use Chrome
              </span>
            </div>

            <ol className="mt-5 space-y-3.5 text-sm leading-relaxed text-slate-300">
              {ANDROID_STEPS.map((content, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-slate-700 bg-slate-800 text-xs font-bold text-emerald-300">
                    {idx + 1}
                  </span>
                  <span>{content}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-10 flex justify-center">
          <CtaButton size="lg" variant="primary" trackLabel="install_guide">
            Open App &amp; Start 14-Day Free Trial
          </CtaButton>
        </div>
      </div>
    </section>
  );
}
