"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, LoaderCircle, Mail } from "lucide-react";
import { AuthField, PasswordField } from "@/components/auth/auth-field";
import { FormNotice } from "@/components/auth/form-notice";
import { postAuthRequest } from "@/lib/auth-request";
import {
  validateEmail,
  validateLogin,
  type LoginErrors,
  type LoginValues,
} from "@/lib/auth-validation";

const initialValues: LoginValues = { email: "", password: "" };

type Notice = { tone: "info" | "error"; text: string };

export function LoginForm() {
  const router = useRouter();
  const [values, setValues] = useState<LoginValues>(initialValues);
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState<LoginErrors>({});
  const [notice, setNotice] = useState<Notice | null>(null);
  const [resetOpen, setResetOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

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

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    const nextErrors = validateLogin(values);
    setErrors(nextErrors);
    setNotice(null);

    if (nextErrors.email) {
      emailRef.current?.focus();
      return;
    }

    if (nextErrors.password) {
      passwordRef.current?.focus();
      return;
    }

    setResetOpen(false);
    setSubmitting(true);

    const result = await postAuthRequest("/api/auth/login", {
      email: values.email,
      password: values.password,
      remember,
    });

    if (result.ok) {
      router.replace("/dashboard");
      router.refresh();
      return;
    }

    setSubmitting(false);

    const fieldErrors = result.error.errors;
    if (fieldErrors) {
      const mapped: LoginErrors = {};
      if (typeof fieldErrors.email === "string") mapped.email = fieldErrors.email;
      if (typeof fieldErrors.password === "string") {
        mapped.password = fieldErrors.password;
      }

      if (mapped.email || mapped.password) {
        setErrors(mapped);
        if (mapped.email) emailRef.current?.focus();
        else passwordRef.current?.focus();
        return;
      }
    }

    setNotice({
      tone: "error",
      text:
        result.error.message ??
        "We couldn't log you in right now. Please try again.",
    });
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
        aria-busy={submitting}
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
                disabled={submitting}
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
              Password reset isn&apos;t set up yet. Try your password again—if
              it still doesn&apos;t work, resetting it here is coming soon.
            </p>
          )}
        </div>

        {notice && <FormNotice tone={notice.tone}>{notice.text}</FormNotice>}

        <button
          type="submit"
          disabled={submitting}
          className="group flex h-[54px] w-full items-center justify-center gap-2 rounded-full bg-ink px-6 text-sm font-bold text-white transition-colors duration-200 hover:bg-[#1a1d15] disabled:cursor-wait disabled:opacity-75"
        >
          {submitting ? "Logging in…" : "Log in"}
          {submitting ? (
            <LoaderCircle
              className="h-4 w-4 animate-spin text-volt motion-reduce:animate-none"
              aria-hidden="true"
            />
          ) : (
            <ArrowRight
              className="h-4 w-4 text-volt transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
              aria-hidden="true"
            />
          )}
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
