import type { ReactNode } from "react";
import { CircleAlert, CircleCheck } from "lucide-react";

type FormNoticeProps = {
  id?: string;
  tone: "info" | "error";
  children: ReactNode;
};

export function FormNotice({ id, tone, children }: FormNoticeProps) {
  const isError = tone === "error";
  const Icon = isError ? CircleAlert : CircleCheck;

  return (
    <div
      id={id}
      role={isError ? "alert" : "status"}
      aria-live={isError ? "assertive" : "polite"}
      className={`flex items-start gap-3 rounded-2xl border px-4 py-3.5 text-[13px] leading-relaxed ${
        isError
          ? "border-[#e7b4aa] bg-[#fff4f1] text-[#8f1d10]"
          : "border-ink/10 bg-white/70 text-ink/75"
      }`}
    >
      <span
        className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full ${
          isError ? "bg-[#f9d8d2] text-[#b42318]" : "bg-ink text-volt"
        }`}
      >
        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
      <p>{children}</p>
    </div>
  );
}
