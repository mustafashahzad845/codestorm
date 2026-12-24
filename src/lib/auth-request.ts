export type AuthRequestError = {
  message?: string;
  errors?: Record<string, string>;
};

export type AuthRequestResult =
  | { ok: true; data: Record<string, unknown> }
  | { ok: false; status: number; error: AuthRequestError };

/** POST JSON to an auth API route and normalize success/error responses. */
export async function postAuthRequest(
  path: string,
  payload: unknown,
): Promise<AuthRequestResult> {
  try {
    const response = await fetch(path, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });

    let data: unknown = null;
    try {
      data = await response.json();
    } catch {
      // Non-JSON response (e.g. proxy error page); fall back to a generic message.
    }

    if (response.ok) {
      return {
        ok: true,
        data:
          typeof data === "object" && data !== null
            ? (data as Record<string, unknown>)
            : {},
      };
    }

    return {
      ok: false,
      status: response.status,
      error:
        typeof data === "object" && data !== null
          ? (data as AuthRequestError)
          : {},
    };
  } catch {
    return {
      ok: false,
      status: 0,
      error: {
        message:
          "We couldn't reach the server. Check your connection and try again.",
      },
    };
  }
}
