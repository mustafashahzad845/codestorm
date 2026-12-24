export type LoginValues = {
  email: string;
  password: string;
};

export type LoginErrors = Partial<Record<keyof LoginValues, string>>;

export type SignupValues = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  consent: boolean;
};

export type SignupErrors = Partial<Record<keyof SignupValues, string>>;

export type PasswordChecks = {
  length: boolean;
  letter: boolean;
  number: boolean;
};

export type FieldErrors<Values> = Partial<Record<keyof Values, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function normalizeEmail(value: string) {
  return value.trim().toLowerCase();
}

export function validateEmail(value: string): string | undefined {
  const email = normalizeEmail(value);

  if (!email) return "Enter your email address.";
  if (!EMAIL_PATTERN.test(email)) return "Enter a valid email address.";
  if (email.length > 254) return "Email address is too long.";

  return undefined;
}

export function getPasswordChecks(password: string): PasswordChecks {
  return {
    length: password.length >= 8,
    letter: /[A-Za-z]/.test(password),
    number: /\d/.test(password),
  };
}

export function getPasswordError(password: string): string | undefined {
  if (!password) return "Create a password.";

  const checks = getPasswordChecks(password);

  if (!checks.length) return "Use at least 8 characters.";
  if (!checks.letter || !checks.number) {
    return "Include at least one letter and one number.";
  }
  if (password.length > 72) return "Use 72 characters or fewer.";

  return undefined;
}

export function validateLogin(values: LoginValues): LoginErrors {
  const errors: LoginErrors = {};
  const emailError = validateEmail(values.email);

  if (emailError) errors.email = emailError;
  if (!values.password) errors.password = "Enter your password.";

  return errors;
}

export function validateSignup(values: SignupValues): SignupErrors {
  const errors: SignupErrors = {};
  const name = values.name.trim();

  if (!name) {
    errors.name = "Enter your full name.";
  } else if (name.length < 2) {
    errors.name = "Name must be at least 2 characters.";
  } else if (name.length > 60) {
    errors.name = "Name must be 60 characters or fewer.";
  }

  const emailError = validateEmail(values.email);
  if (emailError) errors.email = emailError;

  const passwordError = getPasswordError(values.password);
  if (passwordError) errors.password = passwordError;

  if (!values.confirmPassword) {
    errors.confirmPassword = "Re-enter your password.";
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = "Passwords do not match.";
  }

  if (!values.consent) {
    errors.consent = "Please confirm that you understand savings are estimates.";
  }

  return errors;
}

export function hasErrors<Values>(errors: FieldErrors<Values>) {
  return Object.keys(errors).length > 0;
}
