import { NextResponse } from "next/server";
import {
  createUser,
  hashPassword,
  isUniqueViolation,
  startSession,
} from "@/lib/auth";
import {
  hasErrors,
  normalizeEmail,
  validateSignup,
} from "@/lib/auth-validation";

const NO_STORE = { "Cache-Control": "no-store" };

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { message: "Invalid request body." },
      { status: 400, headers: NO_STORE },
    );
  }

  const input =
    typeof body === "object" && body !== null
      ? (body as Record<string, unknown>)
      : {};

  const values = {
    name: typeof input.name === "string" ? input.name : "",
    email: typeof input.email === "string" ? input.email : "",
    password: typeof input.password === "string" ? input.password : "",
    confirmPassword:
      typeof input.confirmPassword === "string" ? input.confirmPassword : "",
    consent: input.consent === true,
  };

  const errors = validateSignup(values);
  if (hasErrors(errors)) {
    return NextResponse.json(
      { errors },
      { status: 422, headers: NO_STORE },
    );
  }

  try {
    const user = await createUser({
      name: values.name.trim(),
      email: normalizeEmail(values.email),
      passwordHash: await hashPassword(values.password),
    });

    // New accounts stay signed in on this device.
    await startSession(user.id, true);

    return NextResponse.json(
      { user },
      { status: 201, headers: NO_STORE },
    );
  } catch (error) {
    if (isUniqueViolation(error)) {
      return NextResponse.json(
        {
          errors: {
            email:
              "An account with this email already exists. Log in instead.",
          },
        },
        { status: 409, headers: NO_STORE },
      );
    }

    console.error("Signup failed:", error);
    return NextResponse.json(
      { message: "We couldn't create your account right now. Please try again." },
      { status: 500, headers: NO_STORE },
    );
  }
}
