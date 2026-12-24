import { connection, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";

const NO_STORE = { "Cache-Control": "no-store" };

export async function GET() {
  // Session cookies are per-request data, so skip build-time prerendering.
  await connection();

  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { user: null },
        { status: 401, headers: NO_STORE },
      );
    }

    return NextResponse.json({ user }, { headers: NO_STORE });
  } catch (error) {
    console.error("Session lookup failed:", error);
    return NextResponse.json(
      { message: "We couldn't check your session right now." },
      { status: 500, headers: NO_STORE },
    );
  }
}
