import { NextResponse } from "next/server";
import { authenticateWithPassword, startSession } from "@/lib/auth";
import {
  hasErrors,
  normalizeEmail,
  validateLogin,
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
    email: typeof input.email === "string" ? input.email : "",
    password: typeof input.password === "string" ? input.password : "",
  };
  const remember = input.remember === true;

  const errors = validateLogin(values);
  if (hasErrors(errors)) {
    return NextResponse.json(
      { errors },
      { status: 422, headers: NO_STORE },
    );
  }

  try {
    const user = await authenticateWithPassword(
      normalizeEmail(values.email),
      values.password,
    );

    if (!user) {
      return NextResponse.json(
        { message: "Incorrect email or password. Please try again." },
        { status: 401, headers: NO_STORE },
      );
    }

    await startSession(user.id, remember);

    return NextResponse.json({ user }, { headers: NO_STORE });
  } catch (error) {
    console.error("Login failed:", error);
    return NextResponse.json(
      { message: "We couldn't log you in right now. Please try again." },
      { status: 500, headers: NO_STORE },
    );
  }
}
