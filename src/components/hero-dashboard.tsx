import {
  BellRing,
  Fan,
  Gauge,
  Home,
  Lightbulb,
  PlugZap,
  Timer,
} from "lucide-react";
import { PEAK_HOURS_SOURCE_LABEL, PEAK_SEASONS } from "@/lib/peak-hours";

// The dashboard preview shows the November–March (winter) schedule, which
// includes December. Both seasonal windows are listed in the peak-hours section.
const previewSeason = PEAK_SEASONS[0];

const swaps = [
  {
    name: "Ceiling fan",
    currentW: "50W",
    swapW: "20W BLDC",
    saving: "-60%",
    icon: Fan,
  },
  {
    name: "Incandescent bulbs",
    currentW: "60W",
    swapW: "9W LED",
    saving: "-85%",
    icon: Lightbulb,
  },
];

export function HeroDashboard() {
  return (
    <div className="relative mx-auto w-full max-w-[560px] lg:mx-0 lg:ml-auto">
      {/* Decorative orbit rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-16 hidden h-60 w-60 rounded-full border border-volt/20 lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 -top-8 hidden h-40 w-40 rounded-full border border-volt/10 lg:block"
      />

      {/* Dashboard frame */}
      <div className="relative rounded-[2rem] border border-white/10 bg-ink-soft p-2.5 shadow-[0_45px_90px_-30px_rgba(0,0,0,0.95)] sm:p-3">
        <div className="overflow-hidden rounded-[1.55rem] border border-white/[0.07] bg-[#0b0d0a]">
          {/* Top bar */}
          <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] px-4 py-3.5 sm:px-5">
            <div className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-[10px] bg-volt/10 text-volt">
                <Home className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[13px] font-semibold leading-tight text-white">
                  My home
                </p>
                <p className="mt-0.5 text-[10px] leading-none text-white/60">
                  {PEAK_HOURS_SOURCE_LABEL}
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-white/55">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#9be15d] opacity-50 motion-reduce:animate-none" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#9be15d]" />
              </span>
              Preview
            </span>
          </div>

          <div className="px-4 py-4 sm:px-5 sm:py-5">
            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="font-mono text-[9px] font-medium uppercase tracking-[0.18em] text-white/60">
                  Today&apos;s energy plan
                </p>
                <p className="mt-1.5 font-display text-lg font-semibold tracking-tight text-white">
                  Your home at a glance
                </p>
              </div>
              <span className="hidden rounded-full border border-white/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-white/60 sm:inline-flex">
                Sample day
              </span>
            </div>

            {/* Schedule + peak cards */}
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.035] p-4">
                <div className="flex items-center gap-1.5 font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-white/60">
                  <PlugZap className="h-3.5 w-3.5 shrink-0 text-volt" aria-hidden="true" />
                  Next cut
                </div>
                <p className="mt-3 font-display text-[1.45rem] font-semibold leading-[1.05] tracking-tight text-white sm:text-[1.6rem]">
                  06:00 –
                  <br />
                  07:00 PM
                </p>
                <p className="mt-2.5 text-[11px] text-white/60">
                  Today · 1 hour
                </p>
              </div>

              <div className="relative overflow-hidden rounded-2xl bg-volt p-4 text-ink">
                <Gauge
                  aria-hidden="true"
                  className="absolute -bottom-3 -right-3 h-16 w-16 text-ink/[0.08]"
                  strokeWidth={1.5}
                />
                <div className="relative flex items-center gap-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-ink/70">
                  <Timer className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  Peak hours
                </div>
                <p className="relative mt-3 font-display text-[1.45rem] font-bold leading-[1.05] tracking-tight sm:text-[1.6rem]">
                  {previewSeason.startLabel} –
                  <br />
                  {previewSeason.endLabel}
                </p>
                <p className="relative mt-2.5 text-[11px] font-semibold text-ink/70">
                  {previewSeason.shortLabel} · 80W guard
                </p>
              </div>
            </div>

            {/* Watt-wise swaps */}
            <div className="mt-5">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[13px] font-semibold text-white">
                  Watt-wise swaps
                </p>
                <span className="font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-volt">
                  2 ideas found
                </span>
              </div>

              <ul className="mt-2.5 space-y-2">
                {swaps.map((swap) => {
                  const Icon = swap.icon;
                  return (
                    <li
                      key={swap.name}
                      className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] px-3 py-2.5"
                    >
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-volt/10 text-volt">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[13px] font-medium text-white">
                          {swap.name}
                        </p>
                        <p className="mt-0.5 truncate text-[11px] text-white/60">
                          {swap.currentW} →{" "}
                          <span className="text-volt">{swap.swapW}</span>
                        </p>
                      </div>
                      <span className="shrink-0 rounded-md bg-volt/15 px-2 py-1 font-mono text-[10px] font-bold text-volt">
                        {swap.saving}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* 80W rule note */}
            <div className="mt-3.5 flex items-center gap-2.5 rounded-xl border border-volt/15 bg-volt/[0.06] px-3 py-2.5">
              <Gauge className="h-4 w-4 shrink-0 text-volt" aria-hidden="true" />
              <p className="text-[11px] leading-snug text-white/55">
                <span className="font-semibold text-white">80W rule:</span>{" "}
                3 appliances flagged for peak hours.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Floating yellow badge */}
      <div className="absolute -top-4 right-4 z-20 flex rotate-2 items-center gap-1.5 rounded-full bg-volt px-3.5 py-2 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-ink shadow-[0_10px_30px_-8px_rgba(247,217,23,0.55)] sm:right-6">
        <Gauge className="h-3.5 w-3.5" aria-hidden="true" />
        80W peak guard on
      </div>

      {/* Floating peak-hour alert: sits in flow on phones, overlaps the
          dashboard edge on larger screens. */}
      <div className="relative z-20 mx-3 -mt-5 flex items-center gap-3 rounded-2xl border border-white/10 bg-paper p-3.5 text-ink shadow-[0_20px_50px_-12px_rgba(0,0,0,0.75)] sm:absolute sm:-bottom-7 sm:-left-8 sm:mx-0 sm:mt-0 sm:w-[325px]">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ink text-volt">
          <BellRing className="h-5 w-5" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="text-[13px] font-semibold leading-tight">
            Peak hours start at {previewSeason.startLabel}
          </p>
          <p className="mt-1 text-[11px] leading-snug text-ink/60">
            {previewSeason.shortLabel} in Karachi · Pause the iron, swap the
            fan.
          </p>
        </div>
      </div>
    </div>
  );
}
