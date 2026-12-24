import { NextResponse } from "next/server";
import { endSession } from "@/lib/auth";

const NO_STORE = { "Cache-Control": "no-store" };

export async function POST() {
  try {
    await endSession();
    return NextResponse.json({ ok: true }, { headers: NO_STORE });
  } catch (error) {
    console.error("Logout failed:", error);
    return NextResponse.json(
      { message: "We couldn't log you out right now. Please try again." },
      { status: 500, headers: NO_STORE },
    );
  }
}
