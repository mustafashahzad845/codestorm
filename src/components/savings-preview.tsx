"use client";

import { useId, useState, type CSSProperties } from "react";
import {
  Fan,
  Lamp,
  Lightbulb,
  Tv,
  TrendingDown,
  type LucideIcon,
} from "lucide-react";

type SwapOption = {
  id: string;
  label: string;
  currentLabel: string;
  currentW: number;
  swapLabel: string;
  swapW: number;
  defaultHours: number;
  icon: LucideIcon;
};

const SWAPS: readonly SwapOption[] = [
  {
    id: "fan",
    label: "Fan",
    currentLabel: "Ordinary fan",
    currentW: 50,
    swapLabel: "BLDC fan",
    swapW: 20,
    defaultHours: 8,
    icon: Fan,
  },
  {
    id: "bulbs",
    label: "Bulbs",
    currentLabel: "Incandescent bulbs",
    currentW: 60,
    swapLabel: "LED bulbs",
    swapW: 9,
    defaultHours: 5,
    icon: Lightbulb,
  },
  {
    id: "tube",
    label: "Tube light",
    currentLabel: "Old tube light",
    currentW: 40,
    swapLabel: "LED batten",
    swapW: 18,
    defaultHours: 6,
    icon: Lamp,
  },
  {
    id: "tv",
    label: "Television",
    currentLabel: "Old LCD TV",
    currentW: 120,
    swapLabel: "Efficient LED TV",
    swapW: 55,
    defaultHours: 4,
    icon: Tv,
  },
];

const MIN_HOURS = 1;
const MAX_HOURS = 12;
const DAYS_PER_MONTH = 30;
const DONUT_CIRCUMFERENCE = 2 * Math.PI * 38;

function formatEnergy(value: number) {
  const rounded = Math.round(value * 10) / 10;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
}

export function SavingsPreview() {
  const rangeId = useId();
  const [selectedId, setSelectedId] = useState<string>(SWAPS[0].id);
  const [hours, setHours] = useState<number>(SWAPS[0].defaultHours);

  const selected = SWAPS.find((swap) => swap.id === selectedId) ?? SWAPS[0];

  const currentMonthlyKwh =
    (selected.currentW * hours * DAYS_PER_MONTH) / 1000;
  const swappedMonthlyKwh =
    (selected.swapW * hours * DAYS_PER_MONTH) / 1000;
  const savedMonthlyKwh = currentMonthlyKwh - swappedMonthlyKwh;
  const savedPercent = Math.round((savedMonthlyKwh / currentMonthlyKwh) * 100);
  const swappedBarWidth = (selected.swapW / selected.currentW) * 100;
  const rangeProgress = ((hours - MIN_HOURS) / (MAX_HOURS - MIN_HOURS)) * 100;

  const handleSelect = (swap: SwapOption) => {
    setSelectedId(swap.id);
    setHours(swap.defaultHours);
  };

  return (
    <div className="rounded-[2rem] border border-ink/10 bg-paper p-5 text-ink shadow-[0_40px_90px_-30px_rgba(0,0,0,0.9)] sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink/60">
            Savings preview
          </p>
          <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.03em] sm:text-[1.75rem]">
            See the difference.
          </h3>
        </div>
        <span className="mt-1 shrink-0 rounded-full border border-ink/15 px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-ink/60">
          Illustrative
        </span>
      </div>

      {/* Appliance picker */}
      <div className="mt-6">
        <p
          id={`${rangeId}-picker-label`}
          className="text-[13px] font-semibold"
        >
          Pick an appliance to swap
        </p>
        <div
          role="group"
          aria-labelledby={`${rangeId}-picker-label`}
          className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4"
        >
          {SWAPS.map((swap) => {
            const Icon = swap.icon;
            const isActive = swap.id === selected.id;

            return (
              <button
                key={swap.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleSelect(swap)}
                className={`flex items-center gap-2 rounded-2xl border px-3 py-3 text-left text-[13px] font-semibold transition-all duration-200 focus-visible:outline-ink ${
                  isActive
                    ? "border-ink bg-ink text-white shadow-[0_10px_24px_-12px_rgba(9,10,8,0.75)]"
                    : "border-ink/10 bg-white/45 text-ink/70 hover:border-ink/30 hover:bg-white/75"
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    isActive ? "text-volt" : "text-ink/60"
                  }`}
                  aria-hidden="true"
                />
                <span className="truncate">{swap.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Daily use slider */}
      <div className="mt-6">
        <div className="flex items-center justify-between gap-3">
          <label htmlFor={rangeId} className="text-[13px] font-semibold">
            Daily use
            <span className="ml-1.5 font-normal text-ink/60">
              {selected.label.toLowerCase()}
            </span>
          </label>
          <span className="shrink-0 rounded-full bg-ink px-3 py-1 font-mono text-[11px] font-bold text-volt">
            {hours} {hours === 1 ? "hr" : "hrs"} / day
          </span>
        </div>
        <input
          id={rangeId}
          type="range"
          min={MIN_HOURS}
          max={MAX_HOURS}
          step={1}
          value={hours}
          onChange={(event) => setHours(Number(event.target.value))}
          aria-valuetext={`${hours} ${hours === 1 ? "hour" : "hours"} per day`}
          className="range-ink mt-4 w-full"
          style={{ "--range-progress": `${rangeProgress}%` } as CSSProperties}
        />
        <div className="mt-2 flex justify-between font-mono text-[10px] text-ink/60">
          <span>1 hr</span>
          <span>12 hrs</span>
        </div>
      </div>

      {/* Before / after bars */}
      <div className="mt-6 space-y-4">
        <div>
          <div className="flex items-baseline justify-between gap-3 text-xs">
            <span className="font-medium text-ink/70">
              {selected.currentLabel}
              <span className="ml-1.5 font-mono text-[10px] text-ink/60">
                {selected.currentW}W
              </span>
            </span>
            <span className="shrink-0 font-mono font-semibold">
              {formatEnergy(currentMonthlyKwh)} kWh
            </span>
          </div>
          <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-ink/[0.07]">
            <div className="h-full w-full rounded-full bg-ink/20" />
          </div>
        </div>

        <div>
          <div className="flex items-baseline justify-between gap-3 text-xs">
            <span className="font-medium text-ink/70">
              {selected.swapLabel}
              <span className="ml-1.5 font-mono text-[10px] text-ink/60">
                {selected.swapW}W
              </span>
            </span>
            <span className="shrink-0 font-mono font-semibold">
              {formatEnergy(swappedMonthlyKwh)} kWh
            </span>
          </div>
          <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-ink/[0.07]">
            <div
              className="h-full rounded-full bg-ink transition-[width] duration-300 motion-reduce:transition-none"
              style={{ width: `${swappedBarWidth}%` }}
            />
          </div>
        </div>
      </div>

      {/* Result */}
      <div
        aria-live="polite"
        className="mt-6 rounded-[1.5rem] bg-ink p-5 text-white sm:p-6"
      >
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-volt">
              Estimated savings
            </p>
            <p className="mt-3 font-display text-[2.65rem] font-bold leading-none tracking-[-0.04em] text-volt sm:text-[3rem]">
              {formatEnergy(savedMonthlyKwh)}
            </p>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-white/60">
              kWh saved / month
            </p>
            <p className="mt-3 text-xs leading-relaxed text-white/55">
              That&apos;s{" "}
              <span className="font-semibold text-white">
                {savedPercent}% less energy
              </span>{" "}
              for your {selected.label.toLowerCase()}.
            </p>
          </div>

          <div className="relative grid h-20 w-20 shrink-0 place-items-center sm:h-24 sm:w-24">
            <svg
              viewBox="0 0 96 96"
              className="h-full w-full -rotate-90"
              aria-hidden="true"
            >
              <circle
                cx="48"
                cy="48"
                r="38"
                fill="none"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="8"
              />
              <circle
                cx="48"
                cy="48"
                r="38"
                fill="none"
                stroke="#f7d917"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={DONUT_CIRCUMFERENCE}
                strokeDashoffset={
                  DONUT_CIRCUMFERENCE * (1 - savedPercent / 100)
                }
                className="transition-[stroke-dashoffset] duration-300 motion-reduce:transition-none"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-display text-xl font-bold leading-none text-volt sm:text-2xl">
                {savedPercent}%
              </span>
              <span className="mt-1 font-mono text-[7px] uppercase tracking-[0.14em] text-white/60">
                less
              </span>
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-white/10 pt-4 font-mono text-[10px] text-white/60">
          <span className="inline-flex items-center gap-1.5">
            <TrendingDown className="h-3.5 w-3.5" aria-hidden="true" />
            Now: {formatEnergy(currentMonthlyKwh)} kWh
          </span>
          <span>After swap: {formatEnergy(swappedMonthlyKwh)} kWh</span>
        </div>
      </div>

      <p className="mt-3.5 text-[11px] leading-relaxed text-ink/60">
        Assumes 30 days of use at the same daily hours. Wattages are
        illustrative; actual savings vary by model and usage.
      </p>
    </div>
  );
}
