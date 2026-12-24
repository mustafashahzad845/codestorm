import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import { query } from "@/lib/db";

export const SESSION_COOKIE_NAME = "electrisave_session";

const BCRYPT_ROUNDS = 12;
const REMEMBER_DAYS = 30;
const SHORT_SESSION_HOURS = 12;
const HOUR_MS = 60 * 60 * 1000;
const DAY_MS = 24 * HOUR_MS;

/**
 * Fixed hash used to keep failed-login timing similar when the email is unknown.
 * It does not belong to any account.
 */
const DUMMY_PASSWORD_HASH =
  "$2b$12$3lX1iCX2VKe0jeLLGe9vZOXnkzHYM0dT38bOTljKKSEfx.SC7uMs2";

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  createdAt: string;
};

type UserRow = {
  id: string;
  name: string;
  email: string;
  created_at: Date | string;
};

type UserWithPasswordRow = UserRow & {
  password_hash: string;
};

function toAuthUser(row: UserRow): AuthUser {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    createdAt: new Date(row.created_at).toISOString(),
  };
}

function hashToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

function sessionCookieOptions(remember: boolean) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    ...(remember ? { maxAge: REMEMBER_DAYS * 24 * 60 * 60 } : {}),
  };
}

export function hashPassword(password: string) {
  return bcrypt.hash(password, BCRYPT_ROUNDS);
}

function verifyPassword(password: string, hash: string) {
  return bcrypt.compare(password, hash);
}

/** Returns the user when the email + password match, otherwise null. */
export async function authenticateWithPassword(
  email: string,
  password: string,
): Promise<AuthUser | null> {
  const { rows } = await query<UserWithPasswordRow>(
    `select id, name, email, password_hash, created_at
       from users
      where email = $1
      limit 1`,
    [email],
  );

  const row = rows[0];
  const passwordMatches = await verifyPassword(
    password,
    row?.password_hash ?? DUMMY_PASSWORD_HASH,
  );

  return row && passwordMatches ? toAuthUser(row) : null;
}

export async function createUser(input: {
  name: string;
  email: string;
  passwordHash: string;
}): Promise<AuthUser> {
  const { rows } = await query<UserRow>(
    `insert into users (name, email, password_hash)
     values ($1, $2, $3)
     returning id, name, email, created_at`,
    [input.name, input.email, input.passwordHash],
  );

  return toAuthUser(rows[0]);
}

/**
 * Creates a database session and sets the httpOnly session cookie.
 * "Remember me" sessions persist for 30 days; otherwise the cookie ends with
 * the browser session and the server-side session expires after 12 hours.
 */
export async function startSession(userId: string, remember: boolean) {
  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(
    Date.now() + (remember ? REMEMBER_DAYS * DAY_MS : SHORT_SESSION_HOURS * HOUR_MS),
  );

  await query(
    `insert into sessions (user_id, token_hash, expires_at)
     values ($1, $2, $3)`,
    [userId, hashToken(token), expiresAt],
  );

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, sessionCookieOptions(remember));
}

/** Deletes the current session row (if any) and clears the cookie. */
export async function endSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  try {
    if (token) {
      await query("delete from sessions where token_hash = $1", [
        hashToken(token),
      ]);
    }
  } finally {
    cookieStore.set(SESSION_COOKIE_NAME, "", {
      ...sessionCookieOptions(false),
      maxAge: 0,
    });
  }
}

/** Reads the session cookie and returns the signed-in user, if still valid. */
export async function getCurrentUser(): Promise<AuthUser | null> {
  const token = (await cookies()).get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;

  const { rows } = await query<UserRow>(
    `select u.id, u.name, u.email, u.created_at
       from sessions s
       join users u on u.id = s.user_id
      where s.token_hash = $1
        and s.expires_at > now()
      limit 1`,
    [hashToken(token)],
  );

  return rows[0] ? toAuthUser(rows[0]) : null;
}

/** Postgres unique_violation (e.g. signing up with an email that already exists). */
export function isUniqueViolation(error: unknown) {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (error as { code?: unknown }).code === "23505"
  );
}
