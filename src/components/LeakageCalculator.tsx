"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import CtaButton from "./CtaButton";
import { ANALYTICS_EVENTS, trackEvent } from "@/lib/analytics";

const LOST_TIME_OPTIONS = [15, 30, 45, 60] as const;
const WEEKS_PER_YEAR = 50;
const DAYS_PER_WEEK = 5;

function formatCurrency(value: number): string {
  return value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
}

export default function LeakageCalculator() {
  const [hourlyRate, setHourlyRate] = useState(35);
  const [flaggedHours, setFlaggedHours] = useState(40);
  const [lostMinutesPerDay, setLostMinutesPerDay] = useState<number>(30);

  const hasTrackedRef = useRef(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const annualLostPay = useMemo(() => {
    const lostHoursPerDay = lostMinutesPerDay / 60;
    return lostHoursPerDay * DAYS_PER_WEEK * hourlyRate * WEEKS_PER_YEAR;
  }, [hourlyRate, lostMinutesPerDay]);

  // Track "ROI Calculator Used" once the user actually interacts (debounced),
  // not on initial mount with default values.
  useEffect(() => {
    if (!hasTrackedRef.current) {
      hasTrackedRef.current = true;
      return;
    }
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      trackEvent(ANALYTICS_EVENTS.ROI_CALCULATOR_USED, {
        hourlyRate,
        flaggedHours,
        lostMinutesPerDay,
        annualLostPay: Math.round(annualLostPay),
      });
    }, 500);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hourlyRate, flaggedHours, lostMinutesPerDay]);

  return (
    <section id="calculator" className="border-b border-border-color/60 bg-surface px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
            The Flat-Rate Leakage Estimator
          </h2>
          <p className="mt-3 text-white/60">
            Drag the sliders to match your shop. See what forgotten lines and
            paycheck shorting are actually costing you every year.
          </p>
        </div>

        <div className="rounded-2xl border border-border-color bg-surface-alt p-5 shadow-2xl sm:p-8">
          {/* Hourly Flat Rate */}
          <div className="mb-8">
            <div className="mb-2 flex items-center justify-between">
              <label htmlFor="hourlyRate" className="font-bold text-white">
                Hourly Flat Rate
              </label>
              <span className="rounded bg-black/40 px-3 py-1 font-mono text-lg font-bold text-yellow">
                ${hourlyRate}/hr
              </span>
            </div>
            <input
              id="hourlyRate"
              type="range"
              min={20}
              max={100}
              step={1}
              value={hourlyRate}
              onChange={(e) => setHourlyRate(Number(e.target.value))}
              className="w-full accent-yellow"
            />
            <div className="mt-1 flex justify-between text-xs text-white/40">
              <span>$20</span>
              <span>$100</span>
            </div>
          </div>

          {/* Flagged Hours / Week */}
          <div className="mb-8">
            <div className="mb-2 flex items-center justify-between">
              <label htmlFor="flaggedHours" className="font-bold text-white">
                Flagged Hours / Week
              </label>
              <span className="rounded bg-black/40 px-3 py-1 font-mono text-lg font-bold text-yellow">
                {flaggedHours} hrs
              </span>
            </div>
            <input
              id="flaggedHours"
              type="range"
              min={20}
              max={80}
              step={1}
              value={flaggedHours}
              onChange={(e) => setFlaggedHours(Number(e.target.value))}
              className="w-full accent-yellow"
            />
            <div className="mt-1 flex justify-between text-xs text-white/40">
              <span>20 hrs</span>
              <span>80 hrs</span>
            </div>
          </div>

          {/* Estimated Lost Time / Day */}
          <div className="mb-8">
            <p className="mb-2 font-bold text-white">Estimated Lost Time / Day</p>
            <div className="grid grid-cols-4 gap-2">
              {LOST_TIME_OPTIONS.map((minutes) => (
                <button
                  key={minutes}
                  type="button"
                  onClick={() => setLostMinutesPerDay(minutes)}
                  className={`rounded-lg border px-2 py-3 text-sm font-bold transition-colors sm:text-base ${
                    lostMinutesPerDay === minutes
                      ? "border-lime bg-lime/15 text-lime"
                      : "border-border-color bg-black/30 text-white/60 hover:border-white/30 hover:text-white"
                  }`}
                  aria-pressed={lostMinutesPerDay === minutes}
                >
                  {minutes} min
                </button>
              ))}
            </div>
          </div>

          {/* Output */}
          <div className="rounded-xl border border-lime/30 bg-black/40 p-6 text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-white/50">
              Estimated Annual Pay Lost to Management / Forgotten Lines
            </p>
            <p className="mt-2 text-4xl font-black text-lime text-shadow-glow-lime sm:text-5xl">
              {formatCurrency(annualLostPay)}
              <span className="text-lg text-white/50">/year</span>
            </p>
            <p className="mt-3 text-sm italic text-white/50">
              That&apos;s a Snap-on roll cab paid off in 2 years. Stop the
              bleed.
            </p>
          </div>

          <div className="mt-6 flex justify-center">
            <CtaButton size="lg" variant="lime" trackLabel="calculator_result">
              Stop the Bleed &ndash; Start Free with Google / Apple SSO
            </CtaButton>
          </div>
        </div>
      </div>
    </section>
  );
}
