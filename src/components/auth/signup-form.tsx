"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Check,
  CircleAlert,
  LoaderCircle,
  Mail,
  UserRound,
} from "lucide-react";
import { AuthField, PasswordField } from "@/components/auth/auth-field";
import { FormNotice } from "@/components/auth/form-notice";
import { postAuthRequest } from "@/lib/auth-request";
import {
  getPasswordChecks,
  validateSignup,
  type SignupErrors,
  type SignupValues,
} from "@/lib/auth-validation";

const initialValues: SignupValues = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
  consent: false,
};

type TextField = "name" | "email" | "password" | "confirmPassword";
type Notice = { tone: "info" | "error"; text: string };

function PasswordChecklist({ password }: { password: string }) {
  const checks = getPasswordChecks(password);
  const items = [
    { label: "8+ characters", met: checks.length },
    { label: "One letter", met: checks.letter },
    { label: "One number", met: checks.number },
  ];

  return (
    <ul
      id="signup-password-checks"
      aria-label="Password requirements"
      className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1.5"
    >
      {items.map((item) => (
        <li
          key={item.label}
          className={`flex items-center gap-1.5 text-xs font-medium ${
            item.met ? "text-ink/80" : "text-ink/65"
          }`}
        >
          <span
            className={`grid h-4 w-4 shrink-0 place-items-center rounded-full ${
              item.met
                ? "bg-ink text-volt"
                : "border border-ink/25 bg-white/60"
            }`}
          >
            {item.met && (
              <Check
                className="h-2.5 w-2.5"
                strokeWidth={3}
                aria-hidden="true"
              />
            )}
          </span>
          {item.label}
          <span className="sr-only">
            {item.met ? " (met)" : " (not met yet)"}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function SignupForm() {
  const router = useRouter();
  const [values, setValues] = useState<SignupValues>(initialValues);
  const [errors, setErrors] = useState<SignupErrors>({});
  const [notice, setNotice] = useState<Notice | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const confirmRef = useRef<HTMLInputElement>(null);
  const consentRef = useRef<HTMLInputElement>(null);

  const updateField = <Field extends keyof SignupValues>(
    field: Field,
    value: SignupValues[Field],
  ) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
    setNotice(null);
  };

  const handleBlur = (field: TextField) => {
    if (!values[field].trim()) return;

    const nextErrors = validateSignup(values);
    setErrors((current) => {
      const next = { ...current };
      if (nextErrors[field]) next[field] = nextErrors[field];
      else delete next[field];
      return next;
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    const nextErrors = validateSignup(values);
    setErrors(nextErrors);
    setNotice(null);

    if (nextErrors.name) {
      nameRef.current?.focus();
      return;
    }

    if (nextErrors.email) {
      emailRef.current?.focus();
      return;
    }

    if (nextErrors.password) {
      passwordRef.current?.focus();
      return;
    }

    if (nextErrors.confirmPassword) {
      confirmRef.current?.focus();
      return;
    }

    if (nextErrors.consent) {
      consentRef.current?.focus();
      return;
    }

    setSubmitting(true);

    const result = await postAuthRequest("/api/auth/signup", {
      name: values.name,
      email: values.email,
      password: values.password,
      confirmPassword: values.confirmPassword,
      consent: values.consent,
    });

    if (result.ok) {
      router.replace("/dashboard");
      router.refresh();
      return;
    }

    setSubmitting(false);

    const fieldErrors = result.error.errors;
    if (fieldErrors) {
      const mapped: SignupErrors = {};
      if (typeof fieldErrors.name === "string") mapped.name = fieldErrors.name;
      if (typeof fieldErrors.email === "string") {
        mapped.email = fieldErrors.email;
      }
      if (typeof fieldErrors.password === "string") {
        mapped.password = fieldErrors.password;
      }
      if (typeof fieldErrors.confirmPassword === "string") {
        mapped.confirmPassword = fieldErrors.confirmPassword;
      }
      if (typeof fieldErrors.consent === "string") {
        mapped.consent = fieldErrors.consent;
      }

      if (Object.keys(mapped).length > 0) {
        setErrors(mapped);
        if (mapped.name) nameRef.current?.focus();
        else if (mapped.email) emailRef.current?.focus();
        else if (mapped.password) passwordRef.current?.focus();
        else if (mapped.confirmPassword) confirmRef.current?.focus();
        else consentRef.current?.focus();
        return;
      }
    }

    setNotice({
      tone: "error",
      text:
        result.error.message ??
        "We couldn't create your account right now. Please try again.",
    });
  };

  return (
    <section aria-labelledby="signup-heading">
      <header>
        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink/60">
          Create account
        </p>
        <h1
          id="signup-heading"
          className="mt-3 font-display text-[2.4rem] font-bold leading-[1] tracking-[-0.045em] sm:text-[2.75rem]"
        >
          Start saving today.
        </h1>
        <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-ink/65">
          Set up your free ElectriSave account and see where your home&apos;s
          energy goes.
        </p>
      </header>

      <form
        noValidate
        onSubmit={handleSubmit}
        aria-label="Create your ElectriSave account"
        aria-busy={submitting}
        className="mt-8 space-y-5"
      >
        <AuthField
          id="signup-name"
          label="Full name"
          icon={UserRound}
          type="text"
          name="name"
          autoComplete="name"
          placeholder="e.g. Ayesha Khan"
          value={values.name}
          onChange={(event) => updateField("name", event.target.value)}
          onBlur={() => handleBlur("name")}
          error={errors.name}
          inputRef={nameRef}
        />

        <AuthField
          id="signup-email"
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
          onBlur={() => handleBlur("email")}
          error={errors.email}
          inputRef={emailRef}
        />

        <div>
          <PasswordField
            id="signup-password"
            label="Password"
            name="password"
            autoComplete="new-password"
            placeholder="Create a password"
            value={values.password}
            onChange={(event) => updateField("password", event.target.value)}
            onBlur={() => handleBlur("password")}
            error={errors.password}
            describedBy="signup-password-checks"
            inputRef={passwordRef}
          />
          <PasswordChecklist password={values.password} />
        </div>

        <PasswordField
          id="signup-confirm-password"
          label="Confirm password"
          name="confirmPassword"
          autoComplete="new-password"
          placeholder="Repeat your password"
          value={values.confirmPassword}
          onChange={(event) =>
            updateField("confirmPassword", event.target.value)
          }
          onBlur={() => handleBlur("confirmPassword")}
          error={errors.confirmPassword}
          inputRef={confirmRef}
        />

        <div>
          <label
            htmlFor="signup-consent"
            className="flex cursor-pointer items-start gap-2.5 text-[13px] leading-relaxed text-ink/70"
          >
            <input
              ref={consentRef}
              id="signup-consent"
              name="consent"
              type="checkbox"
              checked={values.consent}
              disabled={submitting}
              onChange={(event) =>
                updateField("consent", event.target.checked)
              }
              aria-invalid={errors.consent ? true : undefined}
              aria-describedby={
                errors.consent ? "signup-consent-error" : undefined
              }
              className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded accent-ink"
            />
            <span>
              I understand that schedules, wattages, and savings shown in
              ElectriSave are estimates.
            </span>
          </label>

          {errors.consent && (
            <p
              id="signup-consent-error"
              role="alert"
              className="mt-2 flex items-start gap-1.5 text-xs font-medium leading-snug text-[#b42318]"
            >
              <CircleAlert
                className="mt-px h-3.5 w-3.5 shrink-0"
                aria-hidden="true"
              />
              {errors.consent}
            </p>
          )}
        </div>

        {notice && <FormNotice tone={notice.tone}>{notice.text}</FormNotice>}

        <button
          type="submit"
          disabled={submitting}
          className="group flex h-[54px] w-full items-center justify-center gap-2 rounded-full bg-ink px-6 text-sm font-bold text-white transition-colors duration-200 hover:bg-[#1a1d15] disabled:cursor-wait disabled:opacity-75"
        >
          {submitting ? "Creating account…" : "Create free account"}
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
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-bold text-ink underline decoration-volt decoration-2 underline-offset-4 transition-colors duration-200 hover:decoration-ink"
        >
          Log in
        </Link>
      </p>
    </section>
  );
}
