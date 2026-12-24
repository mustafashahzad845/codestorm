"use client";

import {
  useState,
  type InputHTMLAttributes,
  type ReactNode,
  type Ref,
} from "react";
import { CircleAlert, Eye, EyeOff, Lock, type LucideIcon } from "lucide-react";

export type AuthFieldProps = {
  id: string;
  label: string;
  icon: LucideIcon;
  error?: string;
  hint?: string;
  describedBy?: string;
  trailing?: ReactNode;
  inputRef?: Ref<HTMLInputElement>;
} & Omit<InputHTMLAttributes<HTMLInputElement>, "id" | "className">;

export function AuthField({
  id,
  label,
  icon: Icon,
  error,
  hint,
  describedBy,
  trailing,
  inputRef,
  ...inputProps
}: AuthFieldProps) {
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const descriptionIds = [
    error ? errorId : hint ? hintId : null,
    describedBy,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div>
      <label
        htmlFor={id}
        className="block text-[13px] font-semibold leading-none text-ink"
      >
        {label}
      </label>

      <div
        className={`mt-2.5 flex items-center gap-3 rounded-2xl border px-4 transition-[border-color,background-color,box-shadow] duration-200 focus-within:bg-white focus-within:ring-4 ${
          error
            ? "border-[#c2412d] bg-[#fff8f6] focus-within:border-[#c2412d] focus-within:ring-[#c2412d]/10"
            : "border-ink/15 bg-white/65 focus-within:border-ink/50 focus-within:ring-ink/[0.06]"
        }`}
      >
        <Icon
          className="h-[18px] w-[18px] shrink-0 text-ink/60"
          strokeWidth={1.9}
          aria-hidden="true"
        />
        <input
          {...inputProps}
          id={id}
          ref={inputRef}
          aria-invalid={error ? true : undefined}
          aria-describedby={descriptionIds || undefined}
          className="h-[50px] w-full min-w-0 bg-transparent text-[15px] text-ink outline-none placeholder:text-ink/60 focus-visible:outline-none"
        />
        {trailing}
      </div>

      {error ? (
        <p
          id={errorId}
          role="alert"
          className="mt-2 flex items-start gap-1.5 text-xs font-medium leading-snug text-[#b42318]"
        >
          <CircleAlert
            className="mt-px h-3.5 w-3.5 shrink-0"
            aria-hidden="true"
          />
          {error}
        </p>
      ) : hint ? (
        <p id={hintId} className="mt-2 text-xs leading-relaxed text-ink/65">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

type PasswordFieldProps = Omit<AuthFieldProps, "icon" | "trailing" | "type">;

export function PasswordField(props: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);

  return (
    <AuthField
      {...props}
      icon={Lock}
      type={visible ? "text" : "password"}
      trailing={
        <button
          type="button"
          onClick={() => setVisible((value) => !value)}
          aria-label={`${visible ? "Hide" : "Show"} ${props.label.toLowerCase()}`}
          aria-pressed={visible}
          aria-controls={props.id}
          className="-mr-1.5 grid h-9 w-9 shrink-0 place-items-center rounded-full text-ink/60 transition-colors duration-200 hover:bg-ink/[0.06] hover:text-ink"
        >
          {visible ? (
            <EyeOff className="h-[18px] w-[18px]" aria-hidden="true" />
          ) : (
            <Eye className="h-[18px] w-[18px]" aria-hidden="true" />
          )}
        </button>
      }
    />
  );
}
