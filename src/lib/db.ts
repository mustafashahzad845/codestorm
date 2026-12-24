import "server-only";
import { Pool, type QueryResultRow } from "pg";

const globalForDb = globalThis as typeof globalThis & {
  electrisavePool?: Pool;
};

/**
 * Shared Neon Postgres pool (pooled connection string).
 * Reused across hot reloads and route handler invocations in the same process.
 */
export function getDb(): Pool {
  if (!globalForDb.electrisavePool) {
    const connectionString = process.env.NEON_CONNECTION_STRING_POOLED;

    if (!connectionString) {
      throw new Error(
        "Missing NEON_CONNECTION_STRING_POOLED environment variable.",
      );
    }

    const pool = new Pool({
      connectionString,
      max: 5,
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 10_000,
    });

    pool.on("error", (error) => {
      console.error("Unexpected Neon Postgres pool error:", error.message);
    });

    globalForDb.electrisavePool = pool;
  }

  return globalForDb.electrisavePool;
}

export async function query<Row extends QueryResultRow>(
  text: string,
  params: unknown[] = [],
) {
  return getDb().query<Row>(text, params);
}
