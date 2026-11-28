/**
 * Database layer — @libsql/client (kompatibel Turso).
 *
 *  Mode 1 (production/Vercel): set DATABASE_URL=libsql://xxx.turso.io
 *        + DATABASE_AUTH_TOKEN=xxx  → konek ke Turso.
 *  Mode 2 (development): DATABASE_URL=file:... → SQLite lokal (folder db/).
 *
 * Schema (identik dengan repo referensi ngunduhmantu):
 *   Guest : id, code (unique), name, createdAt
 *   Rsvp  : id, name, attendance ("hadir"|"tidak"|"ragu"), count, message, createdAt
 *
 * Tabel dibuat otomatis (idempotent) lewat ensureSchema() — nggak perlu
 * migrasi manual saat deploy ke Turso baru.
 */
import { createClient, type Client } from "@libsql/client";
import * as fs from "fs";
import * as path from "path";

const globalForDb = globalThis as unknown as {
  __libsqlClient: Client | undefined;
};

function createDb(): Client {
  const raw = (process.env.DATABASE_URL ?? "").trim();
  const url = raw && raw !== "undefined" && raw !== "null" ? raw : "file:./db/invitation.db";

  const isRemote =
    url.startsWith("libsql://") || url.startsWith("http://") || url.startsWith("https://");

  if (!isRemote) {
    // SQLite lokal — pastikan folder-nya ada.
    const filePath = url.replace(/^file:/, "");
    if (filePath && !filePath.startsWith(":memory:")) {
      try {
        const dir = path.dirname(path.resolve(process.cwd(), filePath));
        if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
      } catch {
        // ignore
      }
    }
  }

  return createClient({
    url,
    authToken: isRemote ? process.env.DATABASE_AUTH_TOKEN : undefined,
  });
}

/** Singleton client (aman untuk hot-reload Next.js di dev). */
export function getDb(): Client {
  if (!globalForDb.__libsqlClient) globalForDb.__libsqlClient = createDb();
  return globalForDb.__libsqlClient;
}

/** Cuid-like id generator (sama dengan repo referensi). */
export function genId(): string {
  return "c" + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
}

let schemaPromise: Promise<void> | null = null;

/**
 * Pastikan tabel Guest & Rsvp ada — idempotent, di-cache per process.
 * Dipanggil di awal setiap route handler.
 */
export function ensureSchema(client?: Client): Promise<void> {
  const db = client ?? getDb();
  if (!schemaPromise) {
    schemaPromise = (async () => {
      await db.execute(`
        CREATE TABLE IF NOT EXISTS "Rsvp" (
          "id"         TEXT NOT NULL PRIMARY KEY,
          "name"       TEXT NOT NULL,
          "attendance" TEXT NOT NULL,
          "count"      INTEGER NOT NULL DEFAULT 1,
          "message"    TEXT,
          "createdAt"  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
        )
      `);
      await db.execute(`
        CREATE TABLE IF NOT EXISTS "Guest" (
          "id"        TEXT NOT NULL PRIMARY KEY,
          "code"      TEXT NOT NULL,
          "name"      TEXT NOT NULL,
          "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
        )
      `);
      await db.execute(
        `CREATE UNIQUE INDEX IF NOT EXISTS "Guest_code_key" ON "Guest"("code")`
      );
    })().catch((err) => {
      // reset cache biar bisa retry kalau koneksi gagal
      schemaPromise = null;
      throw err;
    });
  }
  return schemaPromise;
}
