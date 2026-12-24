import Link from "next/link";
import {
  ArrowRight,
  Check,
  Clock,
  Fan,
  Flame,
  Gauge,
  Lightbulb,
  MapPin,
  PlugZap,
  ShowerHead,
  TrendingDown,
  Zap,
} from "lucide-react";
import { HeroDashboard } from "@/components/hero-dashboard";
import { SavingsPreview } from "@/components/savings-preview";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  formatPeakWindow,
  PEAK_HOURS_NOTE,
  PEAK_HOURS_SOURCE_LABEL,
  PEAK_SEASONS,
} from "@/lib/peak-hours";

const marqueeItems = [
  { icon: MapPin, label: "Area-wise load-shedding" },
  { icon: Gauge, label: "80W peak-hour guard" },
  { icon: Lightbulb, label: "Watt-wise swap ideas" },
  { icon: TrendingDown, label: "Bill-reducing habits" },
  { icon: PlugZap, label: "Every appliance counted" },
];

const pillars = [
  {
    number: "01",
    icon: MapPin,
    kicker: "Plan around the cuts",
    title: "Area-wise load-shedding, made visible.",
    copy: "See your area's upcoming outage windows at a glance, so you can charge devices, finish chores, and plan your day before the lights go out.",
    note: "Know before the lights go out.",
  },
  {
    number: "02",
    icon: PlugZap,
    kicker: "Find the hidden guzzlers",
    title: "Every appliance, accounted for.",
    copy: "Register what runs in your home—fans, lights, fridge, iron. We turn watts and daily hours into a clear picture of where your energy goes.",
    note: "Watts × hours = where your money went.",
  },
  {
    number: "03",
    icon: TrendingDown,
    kicker: "Swap smarter",
    title: "A lower-watt way to do the same thing.",
    copy: "Get practical alternatives and peak-hour rules built around your home. Swap a 50W fan for a 20W BLDC model and keep the comfort for less energy.",
    note: "50W fan → 20W BLDC. Same breeze, 60% less energy.",
  },
];

const appliances = [
  { name: "Ceiling fan", watt: "50W", note: "Low draw", high: false },
  { name: "Refrigerator", watt: "150W", note: "Steady", high: false },
  { name: "Clothes iron", watt: "1,200W", note: "Peak alert", high: true },
];

const playbook = [
  {
    icon: Flame,
    name: "Clothes iron",
    detail: "1,200W",
    advice: "Pause it while peak hours are on.",
    action: "Pause",
    tone: "pause",
  },
  {
    icon: ShowerHead,
    name: "Water heater",
    detail: "2,000W",
    advice: "Run it after the peak window ends.",
    action: "Shift",
    tone: "shift",
  },
  {
    icon: Fan,
    name: "Ceiling fan",
    detail: "50W → 20W BLDC",
    advice: "Swap to a lower-watt fan and stay comfortable.",
    action: "Swap",
    tone: "swap",
  },
  {
    icon: Lightbulb,
    name: "LED bulb",
    detail: "9W",
    advice: "Well below the 80W limit—safe to use.",
    action: "OK",
    tone: "ok",
  },
];

const actionTones: Record<string, string> = {
  pause: "bg-ink text-white",
  shift: "border border-ink/20 bg-paper text-ink",
  swap: "border border-ink/15 bg-volt text-ink",
  ok: "border border-ink/15 text-ink/60",
};

const steps = [
  {
    number: "01",
    icon: MapPin,
    title: "Tell us your area",
    copy: "Pick your locality and see upcoming load-shedding windows before they happen.",
  },
  {
    number: "02",
    icon: PlugZap,
    title: "Register appliances",
    copy: "Add each appliance with its wattage and typical daily hours—no meter required.",
  },
  {
    number: "03",
    icon: Gauge,
    title: "Set your peak guard",
    copy: "Karachi's K-Electric peak hours are built in, and the 80W rule flags heavy loads during costly windows.",
  },
  {
    number: "04",
    icon: TrendingDown,
    title: "Follow your savings",
    copy: "Get lower-watt swaps, better habits, and a clearer monthly energy picture.",
  },
];

export default function Home() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-volt focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-ink"
      >
        Skip to content
      </a>

      <SiteHeader />

      <main id="main-content" tabIndex={-1} className="outline-none">
        {/* ------------------------------ Hero ------------------------------ */}
        <section className="relative isolate overflow-hidden bg-ink">
          <div
            aria-hidden="true"
            className="bg-grid-dark mask-fade-b pointer-events-none absolute inset-0 -z-10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-48 -top-40 -z-10 h-[680px] w-[680px] rounded-full bg-volt/[0.13] blur-[140px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-44 bottom-0 -z-10 h-[420px] w-[420px] rounded-full bg-[#3f4a1a]/25 blur-[120px]"
          />

          <div className="relative mx-auto grid max-w-[1240px] items-center gap-16 px-5 pb-28 pt-12 sm:px-8 sm:pt-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10 lg:px-10 lg:pb-28 lg:pt-20">
            <div className="relative z-10 max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-volt/25 bg-volt/[0.08] py-1.5 pl-2 pr-3.5">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-volt text-ink">
                  <Zap
                    className="h-3 w-3"
                    fill="currentColor"
                    strokeWidth={0}
                    aria-hidden="true"
                  />
                </span>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-volt sm:text-[11px]">
                  Watt-wise energy companion
                </span>
              </div>

              <h1 className="mt-7 font-display text-[clamp(2.75rem,5.2vw,4.5rem)] font-bold leading-[0.94] tracking-[-0.05em] text-white">
                Know your power.
                <span className="mt-1 block text-volt">Cut your bill.</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-white/60 sm:text-lg">
                ElectriSave turns your area&apos;s load-shedding schedule and
                your home&apos;s appliances into one clear plan—so you know
                what&apos;s coming, what&apos;s draining your bill, and what to
                switch, shift, or swap.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/signup"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-volt px-6 py-3.5 text-sm font-bold text-ink transition-colors duration-200 hover:bg-volt-soft"
                >
                  Start saving
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
                    aria-hidden="true"
                  />
                </Link>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:border-white/30 hover:bg-white/[0.07]"
                >
                  See how it works
                </a>
              </div>

              <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2.5">
                {[
                  "Area-wise outage alerts",
                  "80W peak-hour guard",
                  "Watt-wise swap ideas",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-[13px] text-white/55"
                  >
                    <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-volt/15 text-volt">
                      <Check
                        className="h-2.5 w-2.5"
                        strokeWidth={3}
                        aria-hidden="true"
                      />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative lg:pl-2">
              <HeroDashboard />
            </div>
          </div>
        </section>

        {/* ----------------------------- Marquee ----------------------------- */}
        <div
          aria-hidden="true"
          className="select-none overflow-hidden border-y border-ink/15 bg-volt py-3.5 text-ink"
        >
          <div className="flex w-max animate-marquee">
            {[0, 1].map((group) => (
              <div
                key={group}
                className="flex shrink-0 items-center gap-7 px-3.5"
              >
                {marqueeItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={`${group}-${item.label}`}
                      className="flex items-center gap-7"
                    >
                      <span className="flex items-center gap-2 whitespace-nowrap font-display text-[13px] font-bold uppercase tracking-[0.13em] sm:text-sm">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                        {item.label}
                      </span>
                      <Zap
                        className="h-3.5 w-3.5 shrink-0 fill-ink"
                        strokeWidth={0}
                        aria-hidden="true"
                      />
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* ------------------------------- Why ------------------------------- */}
        <section id="why" className="scroll-mt-24 bg-paper text-ink">
          <div className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
            <div className="grid gap-7 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-16">
              <div>
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/60">
                  <span className="h-1.5 w-1.5 rounded-full bg-ink" />
                  Why ElectriSave
                </span>
                <h2 className="mt-5 max-w-3xl font-display text-[clamp(2.25rem,4.6vw,4.1rem)] font-bold leading-[0.98] tracking-[-0.04em]">
                  Your bill isn&apos;t just high.{" "}
                  <span className="text-ink/45">
                    It&apos;s hiding in plain sight.
                  </span>
                </h2>
              </div>
              <p className="max-w-md text-[15px] leading-relaxed text-ink/65 sm:text-base lg:justify-self-end lg:pb-1">
                Most homes don&apos;t know which appliances cost the most, or
                when the grid is about to go dark. ElectriSave turns both into
                a simple plan for using less—and paying less.
              </p>
            </div>

            <div className="mt-14 grid gap-x-9 gap-y-12 border-t-2 border-ink/10 pt-9 md:grid-cols-3">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <article key={pillar.number} className="group">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold tracking-[0.18em] text-ink/60">
                        {pillar.number}
                      </span>
                      <span className="grid h-11 w-11 place-items-center rounded-full border border-ink/15 bg-white/50 text-ink transition-colors duration-300 group-hover:bg-ink group-hover:text-volt">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                    </div>
                    <p className="mt-7 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink/60">
                      {pillar.kicker}
                    </p>
                    <h3 className="mt-3 font-display text-[1.65rem] font-bold leading-[1.08] tracking-[-0.03em]">
                      {pillar.title}
                    </h3>
                    <p className="mt-3.5 text-[15px] leading-relaxed text-ink/65">
                      {pillar.copy}
                    </p>
                    <p className="mt-6 inline-flex rounded-full border border-ink/10 bg-white/45 px-3.5 py-2 font-mono text-[10px] font-medium leading-relaxed tracking-[0.01em] text-ink/70">
                      {pillar.note}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* --------------------------- Savings preview --------------------------- */}
        <section
          id="savings"
          className="relative scroll-mt-24 overflow-hidden bg-ink text-white"
        >
          <div
            aria-hidden="true"
            className="bg-grid-dark mask-fade-b pointer-events-none absolute inset-0 opacity-70"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-40 top-1/3 h-[520px] w-[520px] rounded-full bg-volt/[0.08] blur-[130px]"
          />

          <div className="relative mx-auto grid max-w-[1240px] items-center gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-10">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-volt">
                <span className="h-1.5 w-1.5 rounded-full bg-volt" />
                Watt-wise savings preview
              </span>
              <h2 className="mt-5 font-display text-[clamp(2.25rem,4.4vw,4rem)] font-bold leading-[0.98] tracking-[-0.04em]">
                Same comfort.
                <span className="mt-1 block text-volt">
                  A fraction of the watts.
                </span>
              </h2>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-white/60">
                A 50W fan and a 20W BLDC fan can move the same air. The
                difference is what shows up on your bill. Pick an everyday
                appliance and see how much energy a smarter swap can save.
              </p>

              <ul className="mt-8 space-y-3.5">
                {[
                  "No sign-up needed for this preview",
                  "Simple watt × hours math, shown clearly",
                  "Swap examples are illustrative—your usage sets the number",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-white/65"
                  >
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-volt/15 text-volt">
                      <Check
                        className="h-3 w-3"
                        strokeWidth={3}
                        aria-hidden="true"
                      />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <a
                href="#features"
                className="group mt-9 inline-flex items-center gap-2 text-sm font-bold text-white transition-colors duration-200 hover:text-volt"
              >
                Explore all features
                <ArrowRight
                  className="h-4 w-4 text-volt transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </a>
            </div>

            <SavingsPreview />
          </div>
        </section>

        {/* ----------------------------- Features ----------------------------- */}
        <section id="features" className="scroll-mt-24 bg-paper text-ink">
          <div className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
            <div className="grid gap-7 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-16">
              <div>
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/60">
                  <span className="h-1.5 w-1.5 rounded-full bg-ink" />
                  Inside the app
                </span>
                <h2 className="mt-5 max-w-3xl font-display text-[clamp(2.25rem,4.6vw,4.1rem)] font-bold leading-[0.98] tracking-[-0.04em]">
                  One app.{" "}
                  <span className="text-ink/45">
                    Every watt working harder.
                  </span>
                </h2>
              </div>
              <p className="max-w-md text-[15px] leading-relaxed text-ink/65 sm:text-base lg:justify-self-end lg:pb-1">
                Built around the way homes actually use power: what&apos;s
                plugged in, when it runs, and what it costs you.
              </p>
            </div>

            <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-5">
              {/* Area-wise load shedding */}
              <article className="relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-ink p-6 text-white sm:p-7 md:col-span-2 lg:col-span-7">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-volt/10 blur-3xl"
                />
                <div className="relative flex items-center justify-between gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-volt/10 text-volt">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-white/60">
                    Load-shedding
                  </span>
                </div>
                <h3 className="relative mt-6 font-display text-[1.7rem] font-bold leading-[1.05] tracking-[-0.03em] sm:text-3xl">
                  Never get caught in the dark.
                </h3>
                <p className="relative mt-3 max-w-xl text-sm leading-relaxed text-white/55">
                  Follow your area&apos;s schedule, see upcoming cuts at a
                  glance, and plan your day around them.
                </p>

                <div className="relative mt-7 rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex items-center gap-2 text-xs font-medium text-white/70">
                      <MapPin
                        className="h-3.5 w-3.5 shrink-0 text-volt"
                        aria-hidden="true"
                      />
                      Green Park · Block B
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/60">
                      Sample day
                    </span>
                  </div>

                  <div
                    className="mt-4 flex gap-[3px]"
                    role="img"
                    aria-label="Sample daily load-shedding timeline with a one-hour outage from 6 to 7 PM highlighted in yellow."
                  >
                    {Array.from({ length: 24 }).map((_, hour) => (
                      <span
                        key={hour}
                        className={`h-8 flex-1 rounded-[4px] ${
                          hour === 18 ? "bg-volt" : "bg-white/[0.07]"
                        }`}
                      />
                    ))}
                  </div>
                  <div
                    aria-hidden="true"
                    className="mt-2 flex justify-between font-mono text-[9px] uppercase tracking-[0.1em] text-white/60"
                  >
                    <span>12 AM</span>
                    <span>6 AM</span>
                    <span>12 PM</span>
                    <span>6 PM</span>
                    <span>12 AM</span>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5 border-t border-white/10 pt-4">
                    <span className="flex items-center gap-2 text-xs text-white/65">
                      <span className="h-2 w-2 shrink-0 rounded-full bg-volt" />
                      Scheduled cut · 6:00 – 7:00 PM
                    </span>
                    <span className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-white/60">
                      1 outage today
                    </span>
                  </div>
                </div>
              </article>

              {/* Appliance register */}
              <article className="flex h-full flex-col rounded-[2rem] bg-volt p-6 text-ink sm:p-7 md:col-span-1 lg:col-span-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-ink text-volt">
                    <PlugZap className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full border border-ink/20 px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-ink/65">
                    Appliance register
                  </span>
                </div>
                <h3 className="mt-6 font-display text-[1.7rem] font-bold leading-[1.05] tracking-[-0.03em] sm:text-3xl">
                  Your appliances, finally accounted for.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/70">
                  Add each appliance with its wattage and daily hours. We turn
                  it into a monthly energy picture and flag the heavy draw.
                </p>

                <div className="mt-6 rounded-2xl bg-ink p-4 text-white">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs font-semibold text-white/80">
                      Registered appliances
                    </p>
                    <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/60">
                      3 items
                    </span>
                  </div>
                  <ul className="mt-2 divide-y divide-white/[0.07]">
                    {appliances.map((appliance) => (
                      <li
                        key={appliance.name}
                        className="flex items-center justify-between gap-3 py-3"
                      >
                        <span className="flex items-center gap-2.5 text-[13px] text-white/75">
                          <span
                            className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                              appliance.high ? "bg-volt" : "bg-white/25"
                            }`}
                          />
                          {appliance.name}
                        </span>
                        <span className="flex items-center gap-2.5">
                          <span
                            className={`rounded-md px-2 py-1 font-mono text-[10px] font-semibold ${
                              appliance.high
                                ? "bg-volt/15 text-volt"
                                : "bg-white/[0.06] text-white/55"
                            }`}
                          >
                            {appliance.watt}
                          </span>
                          <span className="hidden w-14 text-right font-mono text-[9px] uppercase tracking-[0.08em] text-white/60 sm:inline">
                            {appliance.note}
                          </span>
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center justify-between border-t border-white/10 pt-3.5 text-[11px]">
                    <span className="text-white/60">Total connected load</span>
                    <span className="font-mono font-semibold text-white">
                      1,400W
                    </span>
                  </div>
                </div>
              </article>

              {/* Watt-wise swaps */}
              <article className="flex h-full flex-col rounded-[2rem] border border-ink/10 bg-white p-6 text-ink sm:p-7 md:col-span-1 lg:col-span-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-ink text-volt">
                    <Lightbulb className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full border border-ink/15 px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-ink/60">
                    Watt-wise swaps
                  </span>
                </div>
                <h3 className="mt-6 font-display text-[1.7rem] font-bold leading-[1.05] tracking-[-0.03em] sm:text-3xl">
                  Smaller watts. Same comfort.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">
                  We spot the energy guzzlers and suggest lower-watt
                  alternatives that still do the job.
                </p>

                <div className="mt-6 rounded-2xl border border-ink/10 bg-paper p-4">
                  <div className="flex items-center gap-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-ink text-volt">
                      <Fan className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[13px] font-semibold leading-tight">
                        Ceiling fan upgrade
                      </p>
                      <p className="mt-0.5 text-[11px] text-ink/60">
                        Replace with a BLDC fan
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 space-y-3">
                    <div>
                      <div className="flex items-baseline justify-between text-[11px]">
                        <span className="text-ink/60">Ordinary fan</span>
                        <span className="font-mono font-semibold">50W</span>
                      </div>
                      <div className="mt-1.5 h-2 rounded-full bg-ink/[0.07]">
                        <div className="h-full w-full rounded-full bg-ink/20" />
                      </div>
                    </div>
                    <div>
                      <div className="flex items-baseline justify-between text-[11px]">
                        <span className="text-ink/60">BLDC fan</span>
                        <span className="font-mono font-semibold">20W</span>
                      </div>
                      <div className="mt-1.5 h-2 rounded-full bg-ink/[0.07]">
                        <div className="h-full w-2/5 rounded-full bg-ink" />
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3 border-t border-ink/10 pt-3.5">
                    <span className="text-[11px] text-ink/60">
                      Same breeze, less power
                    </span>
                    <span className="shrink-0 rounded-full bg-ink px-2.5 py-1 font-mono text-[10px] font-bold text-volt">
                      60% less energy
                    </span>
                  </div>
                </div>
              </article>

              {/* Bill forecast */}
              <article className="relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-ink p-6 text-white sm:p-7 md:col-span-2 lg:col-span-7">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-24 -right-20 h-64 w-64 rounded-full border-[28px] border-white/[0.03]"
                />
                <div className="relative flex items-center justify-between gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-volt/10 text-volt">
                    <TrendingDown className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-white/60">
                    Bill forecast
                  </span>
                </div>
                <h3 className="relative mt-6 font-display text-[1.7rem] font-bold leading-[1.05] tracking-[-0.03em] sm:text-3xl">
                  See the bill before it arrives.
                </h3>
                <p className="relative mt-3 max-w-xl text-sm leading-relaxed text-white/55">
                  Get a monthly energy estimate, a breakdown by appliance, and
                  a clear action list for bringing it down.
                </p>

                <div className="relative mt-7 flex items-end justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.035] p-4 sm:p-5">
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/60">
                      Projected energy
                    </p>
                    <p className="mt-2 font-display text-4xl font-bold tracking-tight text-white">
                      -24%
                      <span className="ml-2 font-sans text-xs font-medium tracking-normal text-white/60">
                        by week 4
                      </span>
                    </p>
                    <p className="mt-2 text-[11px] text-white/60">
                      Sample home · before vs after swaps
                    </p>
                  </div>
                  <div
                    className="flex h-20 shrink-0 items-end gap-1.5 sm:h-24 sm:gap-2"
                    role="img"
                    aria-label="Sample chart showing projected energy use falling over four weeks."
                  >
                    <span className="h-full w-4 rounded-t-md bg-white/15 sm:w-5" />
                    <span className="h-[84%] w-4 rounded-t-md bg-white/20 sm:w-5" />
                    <span className="h-[68%] w-4 rounded-t-md bg-white/25 sm:w-5" />
                    <span className="h-1/2 w-4 rounded-t-md bg-volt sm:w-5" />
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ---------------------------- 80W peak rule ---------------------------- */}
        <section
          id="peak-hours"
          className="relative scroll-mt-24 overflow-hidden border-y border-ink/15 bg-volt text-ink"
        >
          <div
            aria-hidden="true"
            className="bg-grid-light pointer-events-none absolute inset-0 opacity-70"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 top-1/2 -translate-y-1/2 select-none font-display text-[24rem] font-bold leading-none tracking-tighter text-ink/[0.035] lg:text-[32rem]"
          >
            80
          </span>

          <div className="relative mx-auto grid max-w-[1240px] items-center gap-14 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 lg:px-10">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-ink px-3.5 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-volt">
                <Gauge className="h-3.5 w-3.5" aria-hidden="true" />
                The 80W peak-hour rule
              </span>
              <h2 className="mt-6 max-w-xl font-display text-[clamp(2.5rem,5.2vw,4.5rem)] font-bold leading-[0.95] tracking-[-0.045em]">
                Heavy loads don&apos;t belong in peak hours.
              </h2>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-ink/75">
                When demand peaks, power is at its most expensive. ElectriSave
                watches the clock and your load: anything drawing above 80W
                gets flagged, so you can pause it, shift it, or swap it for
                something lighter.
              </p>

              <div className="mt-8 max-w-lg">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink/70">
                    {PEAK_HOURS_SOURCE_LABEL} peak hours
                  </p>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/25 bg-[#fbf8ef]/75 px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-ink/70">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    Seasonal schedule
                  </span>
                </div>

                <ul
                  aria-label="K-Electric Karachi peak hours by season"
                  className="mt-3 divide-y-2 divide-ink/10 overflow-hidden rounded-2xl border-2 border-ink bg-[#fbf8ef]"
                >
                  {PEAK_SEASONS.map((season) => (
                    <li
                      key={season.id}
                      className="flex flex-col gap-1.5 p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                    >
                      <div>
                        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink/65">
                          {season.label}
                        </p>
                        <p className="mt-1 text-[11px] leading-snug text-ink/65">
                          {season.durationHours} hours · higher ToU rate
                        </p>
                      </div>
                      <p className="whitespace-nowrap font-display text-xl font-bold leading-none tracking-[-0.03em] sm:text-[1.3rem]">
                        {formatPeakWindow(season)}
                      </p>
                    </li>
                  ))}
                </ul>

                <p className="mt-3 text-xs leading-relaxed text-ink/70">
                  {PEAK_HOURS_NOTE}
                </p>
              </div>
            </div>

            <div className="relative lg:pl-4">
              <div className="relative rounded-[2rem] border-2 border-ink bg-[#fbf8ef] p-5 pt-7 shadow-[6px_6px_0_0_#090a08] sm:p-8 sm:pt-9 sm:shadow-[10px_10px_0_0_#090a08]">
                <div className="absolute -top-3.5 right-5 rotate-2 rounded-full border-2 border-ink bg-volt px-3 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.14em]">
                  Sample playbook
                </div>

                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-ink text-volt">
                    <Zap
                      className="h-5 w-5"
                      fill="currentColor"
                      strokeWidth={0}
                      aria-hidden="true"
                    />
                  </span>
                  <div>
                    <p className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-ink/60">
                      Peak-hour playbook
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold tracking-[-0.03em]">
                      What to do with each load
                    </h3>
                  </div>
                </div>

                <ul className="mt-5 divide-y divide-ink/10 border-t border-ink/10">
                  {playbook.map((item) => {
                    const Icon = item.icon;
                    return (
                      <li
                        key={item.name}
                        className="flex items-center gap-3 py-4"
                      >
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ink/[0.05] text-ink">
                          <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold leading-snug">
                            {item.name}
                            <span className="ml-1.5 font-mono text-[10px] font-medium text-ink/60">
                              {item.detail}
                            </span>
                          </p>
                          <p className="mt-1 text-xs leading-snug text-ink/60">
                            {item.advice}
                          </p>
                        </div>
                        <span
                          className={`shrink-0 rounded-full px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.12em] ${actionTones[item.tone]}`}
                        >
                          {item.action}
                        </span>
                      </li>
                    );
                  })}
                </ul>

                <p className="mt-4 text-[11px] leading-relaxed text-ink/65">
                  Sample appliances and actions. Peak hours follow
                  K-Electric&apos;s Karachi schedule by season; your peak rate
                  will be configurable in the app.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------------------- How it works ---------------------------- */}
        <section
          id="how-it-works"
          className="relative scroll-mt-24 overflow-hidden bg-ink text-white"
        >
          <div
            aria-hidden="true"
            className="bg-grid-dark mask-fade-b pointer-events-none absolute inset-0 opacity-60"
          />

          <div className="relative mx-auto max-w-[1240px] px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
            <div className="grid gap-7 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-16">
              <div>
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-volt">
                  <span className="h-1.5 w-1.5 rounded-full bg-volt" />
                  How it works
                </span>
                <h2 className="mt-5 max-w-2xl font-display text-[clamp(2.25rem,4.6vw,4.1rem)] font-bold leading-[0.98] tracking-[-0.04em]">
                  From guesswork to a game plan.
                </h2>
              </div>
              <p className="max-w-md text-[15px] leading-relaxed text-white/55 sm:text-base lg:justify-self-end lg:pb-1">
                Four simple steps between your home and a smaller electricity
                bill.
              </p>
            </div>

            <ol className="mt-14 grid gap-x-6 gap-y-11 border-t border-white/10 pt-9 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step) => {
                const Icon = step.icon;
                return (
                  <li key={step.number} className="relative">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-bold tracking-[0.18em] text-volt">
                        {step.number}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-px flex-1 bg-white/10"
                      />
                      <span className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-volt">
                        <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="mt-6 font-display text-xl font-bold tracking-[-0.02em]">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-white/55">
                      {step.copy}
                    </p>
                  </li>
                );
              })}
            </ol>

            {/* Final CTA */}
            <div
              id="get-started"
              className="relative mt-20 scroll-mt-28 overflow-hidden rounded-[2.25rem] bg-volt px-6 py-10 text-ink sm:px-10 sm:py-12 lg:mt-24 lg:px-14 lg:py-14"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-8 -top-12 h-72 w-72 rounded-full border-[28px] border-ink/[0.06]"
              />
              <Zap
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 right-4 h-52 w-52 -rotate-12 text-ink/[0.07] sm:right-14 lg:h-72 lg:w-72"
                fill="currentColor"
                strokeWidth={0}
              />

              <div className="relative max-w-2xl">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-ink/65">
                  Your next bill can be smaller
                </p>
                <h2 className="mt-4 font-display text-[clamp(2.2rem,4.8vw,4rem)] font-bold leading-[0.96] tracking-[-0.045em]">
                  Start with one swap. See where it leads.
                </h2>
                <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-ink/75 sm:text-base">
                  Preview the savings from a single appliance, then picture a
                  whole home of smarter choices.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Link
                    href="/signup"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-bold text-white transition-colors duration-200 hover:bg-[#1a1d15] focus-visible:outline-ink"
                  >
                    Create free account
                    <ArrowRight
                      className="h-4 w-4 text-volt transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
                      aria-hidden="true"
                    />
                  </Link>
                  <a
                    href="#features"
                    className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-ink/80 px-6 py-3 text-sm font-bold text-ink transition-colors duration-200 hover:bg-ink hover:text-white focus-visible:outline-ink"
                  >
                    Explore the features
                  </a>
                </div>
                <p className="mt-5 text-sm text-ink/75">
                  Already have an account?{" "}
                  <Link
                    href="/login"
                    className="font-bold text-ink underline decoration-ink/30 decoration-2 underline-offset-4 transition-colors duration-200 hover:decoration-ink focus-visible:outline-ink"
                  >
                    Log in
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
