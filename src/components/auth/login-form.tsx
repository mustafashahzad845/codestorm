"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { AuthField, PasswordField } from "@/components/auth/auth-field";
import { FormNotice } from "@/components/auth/form-notice";
import {
  validateEmail,
  validateLogin,
  type LoginErrors,
  type LoginValues,
} from "@/lib/auth-validation";

const initialValues: LoginValues = { email: "", password: "" };

export function LoginForm() {
  const [values, setValues] = useState<LoginValues>(initialValues);
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState<LoginErrors>({});
  const [notice, setNotice] = useState<string | null>(null);
  const [resetOpen, setResetOpen] = useState(false);

  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  const updateField = (field: keyof LoginValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
    setNotice(null);
  };

  const handleEmailBlur = () => {
    if (!values.email.trim()) return;

    const error = validateEmail(values.email);
    setErrors((current) => {
      const next = { ...current };
      if (error) next.email = error;
      else delete next.email;
      return next;
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validateLogin(values);
    setErrors(nextErrors);

    if (nextErrors.email) {
      emailRef.current?.focus();
      return;
    }

    if (nextErrors.password) {
      passwordRef.current?.focus();
      return;
    }

    setResetOpen(false);
    setNotice(
      "Your details look good. Login isn't connected yet—secure accounts with MongoDB are the next step, so no account was accessed.",
    );
  };

  return (
    <section aria-labelledby="login-heading">
      <header>
        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink/60">
          Log in
        </p>
        <h1
          id="login-heading"
          className="mt-3 font-display text-[2.4rem] font-bold leading-[1] tracking-[-0.045em] sm:text-[2.75rem]"
        >
          Welcome back.
        </h1>
        <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-ink/65">
          Log in to check your area&apos;s schedule and pick up where your
          savings left off.
        </p>
      </header>

      <form
        noValidate
        onSubmit={handleSubmit}
        aria-label="Log in to ElectriSave"
        className="mt-8 space-y-5"
      >
        <AuthField
          id="login-email"
          label="Email address"
          icon={Mail}
          type="email"
          name="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          placeholder="you@example.com"
          value={values.email}
          onChange={(event) => updateField("email", event.target.value)}
          onBlur={handleEmailBlur}
          error={errors.email}
          inputRef={emailRef}
        />

        <PasswordField
          id="login-password"
          label="Password"
          name="password"
          autoComplete="current-password"
          placeholder="Enter your password"
          value={values.password}
          onChange={(event) => updateField("password", event.target.value)}
          error={errors.password}
          inputRef={passwordRef}
        />

        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <label
              htmlFor="login-remember"
              className="flex cursor-pointer items-center gap-2.5 text-sm text-ink/70"
            >
              <input
                id="login-remember"
                name="remember"
                type="checkbox"
                checked={remember}
                onChange={(event) => setRemember(event.target.checked)}
                className="h-4 w-4 shrink-0 cursor-pointer rounded accent-ink"
              />
              Remember me
            </label>

            <button
              type="button"
              onClick={() => setResetOpen((value) => !value)}
              aria-expanded={resetOpen}
              aria-controls="login-reset-note"
              className="text-sm font-semibold text-ink underline decoration-ink/25 underline-offset-4 transition-colors duration-200 hover:decoration-ink"
            >
              Forgot password?
            </button>
          </div>

          {resetOpen && (
            <p
              id="login-reset-note"
              role="status"
              className="rounded-2xl border border-ink/10 bg-white/60 px-4 py-3 text-xs leading-relaxed text-ink/70"
            >
              Password reset will be available once accounts are connected. For
              now, you can{" "}
              <Link
                href="/signup"
                className="font-semibold text-ink underline decoration-ink/30 underline-offset-2 transition-colors hover:decoration-ink"
              >
                create a free account
              </Link>
              .
            </p>
          )}
        </div>

        {notice && <FormNotice tone="info">{notice}</FormNotice>}

        <button
          type="submit"
          className="group flex h-[54px] w-full items-center justify-center gap-2 rounded-full bg-ink px-6 text-sm font-bold text-white transition-colors duration-200 hover:bg-[#1a1d15]"
        >
          Log in
          <ArrowRight
            className="h-4 w-4 text-volt transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
            aria-hidden="true"
          />
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-ink/65">
        New to ElectriSave?{" "}
        <Link
          href="/signup"
          className="font-bold text-ink underline decoration-volt decoration-2 underline-offset-4 transition-colors duration-200 hover:decoration-ink"
        >
          Create a free account
        </Link>
      </p>
    </section>
  );
}
