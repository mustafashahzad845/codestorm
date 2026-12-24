import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Fan,
  Gauge,
  MapPin,
  PlugZap,
  Timer,
  Zap,
} from "lucide-react";
import { Logo } from "@/components/logo";
import { PEAK_HOURS_SOURCE_LABEL, PEAK_SEASONS } from "@/lib/peak-hours";

// Preview card uses the November–March schedule (which includes December).
const previewSeason = PEAK_SEASONS[0];

type AuthShellProps = {
  variant: "login" | "signup";
  children: ReactNode;
};

const panelContent = {
  login: {
    kicker: "Welcome back",
    title: (
      <>
        Good to see you.
        <span className="mt-1 block text-volt">Let&apos;s keep saving.</span>
      </>
    ),
    copy: "Your area's schedule, your appliances, and your next smart swap are right where you left them.",
  },
  signup: {
    kicker: "Join ElectriSave",
    title: (
      <>
        Take control of
        <span className="mt-1 block text-volt">every watt.</span>
      </>
    ),
    copy: "Create a free account to follow your area's load-shedding schedule, register your appliances, and turn small swaps into a smaller bill.",
  },
} satisfies Record<
  AuthShellProps["variant"],
  { kicker: string; title: ReactNode; copy: string }
>;

const panelHighlights = [
  { icon: MapPin, label: "Area-wise schedules" },
  { icon: Gauge, label: "80W peak guard" },
  { icon: Fan, label: "Watt-wise swaps" },
];

export function AuthShell({ variant, children }: AuthShellProps) {
  const content = panelContent[variant];

  return (
    <div className="auth-page min-h-screen bg-paper text-ink lg:grid lg:grid-cols-[0.93fr_1.07fr]">
      {/* Brand panel */}
      <aside className="relative isolate hidden overflow-hidden bg-ink px-10 py-10 text-white lg:flex lg:flex-col xl:px-14 xl:py-12">
        <div
          aria-hidden="true"
          className="bg-grid-dark mask-fade-b pointer-events-none absolute inset-0 -z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -left-28 -z-10 h-[440px] w-[440px] rounded-full bg-volt/[0.14] blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-28 -z-10 h-72 w-72 rounded-full border border-volt/15"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-6 top-44 -z-10 h-40 w-40 rounded-full border border-volt/10"
        />

        <div className="relative">
          <Logo />
        </div>

        <div className="relative flex flex-1 flex-col justify-center py-10 xl:py-12">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-volt">
            <span className="h-1.5 w-1.5 rounded-full bg-volt" />
            {content.kicker}
          </span>

          <p className="mt-5 font-display text-[clamp(2.5rem,4vw,3.6rem)] font-bold leading-[0.97] tracking-[-0.045em] text-white">
            {content.title}
          </p>

          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-white/65 xl:text-base">
            {content.copy}
          </p>

          {/* Sample plan preview */}
          <div className="relative mt-9 max-w-[470px] rounded-[1.75rem] border border-white/10 bg-[#11140e] p-2.5 shadow-[0_35px_80px_-35px_rgba(0,0,0,0.95)]">
            <div className="rounded-[1.35rem] border border-white/[0.06] bg-[#0b0d0a] p-4 xl:p-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="grid h-8 w-8 place-items-center rounded-[10px] bg-volt text-ink">
                    <Zap
                      className="h-4 w-4"
                      fill="currentColor"
                      strokeWidth={0}
                      aria-hidden="true"
                    />
                  </span>
                  <div>
                    <p className="text-[13px] font-semibold leading-tight text-white">
                      Tonight&apos;s plan
                    </p>
                    <p className="mt-0.5 text-[10px] leading-none text-white/60">
                      {PEAK_HOURS_SOURCE_LABEL}
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-white/60">
                  Preview
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.035] p-3.5">
                  <div className="flex items-center gap-1.5 font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-white/60">
                    <PlugZap
                      className="h-3.5 w-3.5 shrink-0 text-volt"
                      aria-hidden="true"
                    />
                    Next cut
                  </div>
                  <p className="mt-2.5 font-display text-[1.3rem] font-semibold leading-[1.08] tracking-tight text-white">
                    06:00 –
                    <br />
                    07:00 PM
                  </p>
                  <p className="mt-2 text-[10px] text-white/60">Sample cut</p>
                </div>

                <div className="rounded-2xl bg-volt p-3.5 text-ink">
                  <div className="flex items-center gap-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-ink/65">
                    <Timer className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    Peak hours
                  </div>
                  <p className="mt-2.5 font-display text-[1.3rem] font-bold leading-[1.08] tracking-tight">
                    {previewSeason.startLabel} –
                    <br />
                    {previewSeason.endLabel}
                  </p>
                  <p className="mt-2 font-mono text-[9px] font-bold uppercase tracking-[0.1em] text-ink/70">
                    {previewSeason.shortLabel} · 4 hrs
                  </p>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.035] px-3.5 py-3">
                <span className="flex min-w-0 items-center gap-2.5 text-xs text-white/70">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-volt/10 text-volt">
                    <Fan className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="truncate">Ceiling fan swap</span>
                </span>
                <span className="flex shrink-0 items-center gap-1.5 font-mono text-[11px] text-white/65">
                  50W
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  <span className="font-bold text-volt">20W</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        <ul className="relative flex flex-wrap gap-x-6 gap-y-2.5 font-mono text-[10px] uppercase tracking-[0.13em] text-white/60">
          {panelHighlights.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.label} className="flex items-center gap-2">
                <Icon className="h-3.5 w-3.5 text-volt" aria-hidden="true" />
                {item.label}
              </li>
            );
          })}
        </ul>
      </aside>

      {/* Form panel */}
      <main className="auth-surface relative isolate flex min-h-screen flex-col overflow-hidden bg-paper text-ink">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -right-24 -z-10 h-80 w-80 rounded-full bg-volt/30 blur-[110px]"
        />

        <div className="flex items-center justify-between gap-4 px-5 pt-5 sm:px-8 lg:hidden">
          <Logo tone="light" />
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-white/55 px-3.5 py-2 text-xs font-semibold text-ink/75 transition-colors duration-200 hover:border-ink/30 hover:bg-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Home
          </Link>
        </div>

        <div className="flex flex-1 flex-col justify-center px-5 pb-8 pt-7 sm:px-8 sm:pb-10 sm:pt-9 lg:px-12 lg:py-10 xl:px-20">
          <div className="mx-auto w-full max-w-[440px]">
            <div className="mb-7 hidden justify-end lg:flex">
              <Link
                href="/"
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink/65 transition-colors duration-200 hover:text-ink"
              >
                <ArrowLeft
                  className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5 motion-reduce:transition-none"
                  aria-hidden="true"
                />
                Back to home
              </Link>
            </div>

            {children}

            <p className="mt-8 text-center text-xs leading-relaxed text-ink/60 lg:text-left">
              © 2026 ElectriSave · Previews use illustrative data.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
