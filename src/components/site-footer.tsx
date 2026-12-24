import Link from "next/link";
import { Gauge, MapPin, RefreshCw } from "lucide-react";
import { Logo } from "@/components/logo";

const exploreLinks = [
  { label: "Why ElectriSave", href: "#why" },
  { label: "Savings preview", href: "#savings" },
  { label: "Features", href: "#features" },
  { label: "80W peak rule", href: "#peak-hours" },
  { label: "How it works", href: "#how-it-works" },
];

const accountLinks = [
  { label: "Log in", href: "/login" },
  { label: "Create free account", href: "/signup" },
];

const builtAround = [
  { icon: MapPin, label: "Area-wise load-shedding schedules" },
  { icon: Gauge, label: "An 80W peak-hour guard" },
  { icon: RefreshCw, label: "Watt-wise swap suggestions" },
];

// The site is prerendered, so the copyright year is pinned rather than read
// from the clock during render.
const COPYRIGHT_YEAR = 2026;

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-ink text-white">
      <div className="mx-auto max-w-[1240px] px-5 py-12 sm:px-8 sm:py-14 lg:px-10">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.3fr_0.55fr_0.55fr_0.9fr]">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-white/65">
              Area-wise load-shedding, appliance-level clarity, and lower-watt
              swaps—all in one place. Know your power. Cut your bill.
            </p>
          </div>

          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-white/60">
              Explore
            </p>
            <ul className="mt-4 space-y-3 text-sm text-white/60">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors duration-200 hover:text-volt"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-white/60">
              Account
            </p>
            <ul className="mt-4 space-y-3 text-sm text-white/60">
              {accountLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors duration-200 hover:text-volt"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-white/60">
              Built around
            </p>
            <ul className="mt-4 space-y-3 text-sm text-white/60">
              {builtAround.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.label} className="flex items-center gap-2.5">
                    <Icon
                      className="h-4 w-4 shrink-0 text-volt"
                      aria-hidden="true"
                    />
                    {item.label}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <p>© {COPYRIGHT_YEAR} ElectriSave. All rights reserved.</p>
          <p>
            Area schedules, rates, and savings shown are illustrative. Karachi
            peak hours follow K-Electric&apos;s seasonal schedule.
          </p>
        </div>
      </div>
    </footer>
  );
}
