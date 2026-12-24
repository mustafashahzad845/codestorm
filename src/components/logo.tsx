import Link from "next/link";

type LogoProps = {
  className?: string;
  /** "dark" = for dark backgrounds (default), "light" = for light backgrounds. */
  tone?: "dark" | "light";
};

export function Logo({ className = "", tone = "dark" }: LogoProps) {
  const onDark = tone === "dark";

  return (
    <Link
      href="/"
      aria-label="ElectriSave - home"
      className={`group inline-flex items-center gap-2.5 rounded-xl ${className}`}
    >
      <span className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-[13px] bg-volt text-ink shadow-[inset_0_-2px_0_rgba(9,10,8,0.18)] transition-transform duration-300 group-hover:-rotate-6">
        <svg viewBox="0 0 40 40" className="h-10 w-10" aria-hidden="true">
          <path
            d="M15 8v5.2M25 8v5.2"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M22.5 13.1 13.4 24.2h6l-1.5 8.6 9.2-12H21l1.5-7.7Z"
            fill="currentColor"
          />
        </svg>
      </span>
      <span
        className={`font-display text-[1.35rem] font-bold leading-none tracking-[-0.04em] ${
          onDark ? "text-white" : "text-ink"
        }`}
      >
        Electri
        <span className={onDark ? "text-volt" : "text-ink"}>Save</span>
      </span>
    </Link>
  );
}
