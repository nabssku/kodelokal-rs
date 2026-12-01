import { neon } from "@neondatabase/serverless";

type Client = ReturnType<typeof neon>;

let client: Client | null = null;

/** Koneksi Neon dipakai hanya kalau DATABASE_URL tersedia. */
export function getSql(): Client | null {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  if (!client) client = neon(url);
  return client;
}

export const adaDatabase = () => Boolean(process.env.DATABASE_URL);

/**
 * Jalankan query; kalau database belum diset atau gagal, pakai data contoh
 * supaya halaman publik tetap bisa dibuka.
 */
export async function panggil<T>(
  run: (sql: Client) => Promise<T>,
  fallback: T
): Promise<T> {
  const sql = getSql();
  if (!sql) return fallback;
  try {
    return await run(sql);
  } catch (err) {
    console.error("[db] query gagal:", err instanceof Error ? err.message : err);
    return fallback;
  }
}
