"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/logo";

const primaryLinks = [
  { label: "Why ElectriSave", href: "#why" },
  { label: "Features", href: "#features" },
  { label: "80W peak rule", href: "#peak-hours" },
  { label: "How it works", href: "#how-it-works" },
];

const mobileLinks = [
  { label: "Why ElectriSave", href: "#why" },
  { label: "Savings preview", href: "#savings" },
  { label: "Features", href: "#features" },
  { label: "80W peak rule", href: "#peak-hours" },
  { label: "How it works", href: "#how-it-works" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/85 backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-10">
        <Logo />

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {primaryLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/60 transition-colors duration-200 hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/login"
            className="hidden rounded-full px-4 py-2.5 text-sm font-semibold text-white/75 transition-colors duration-200 hover:text-white sm:inline-flex"
          >
            Log in
          </Link>
          <Link
            href="/signup"
            className="hidden items-center gap-1.5 rounded-full bg-volt px-5 py-2.5 text-sm font-bold text-ink transition-colors duration-200 hover:bg-volt-soft sm:inline-flex"
          >
            Get started
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white transition-colors hover:bg-white/10 lg:hidden"
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-white/10 bg-ink px-5 pb-6 pt-3 sm:px-8 lg:hidden"
        >
          <ul className="divide-y divide-white/[0.07]">
            {mobileLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-3.5 text-[15px] font-medium text-white/75 transition-colors hover:text-volt"
                >
                  {link.label}
                  <ArrowUpRight
                    className="h-4 w-4 text-white/55"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-5 grid gap-2.5">
            <Link
              href="/signup"
              onClick={() => setOpen(false)}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-volt px-5 py-3.5 text-sm font-bold text-ink transition-colors hover:bg-volt-soft"
            >
              Create free account
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="inline-flex w-full items-center justify-center rounded-full border border-white/15 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/30 hover:bg-white/[0.06]"
            >
              Log in
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
