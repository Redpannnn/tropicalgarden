import { NextRequest, NextResponse } from "next/server";
import { getDb, ensureSchema } from "@/lib/db";

/** GET /api/guests/lookup?code=xxx → { ok, name|null }.
 *  Kalau code tidak terdaftar → name: null (cover tetap tampil nama literal
 *  dari URL, nggak crash).
 */
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const code = (searchParams.get("code") ?? "").trim().toLowerCase();
    if (!code) {
      return NextResponse.json({ ok: true, name: null });
    }
    const db = getDb();
    await ensureSchema(db);
    const result = await db.execute({
      sql: "SELECT name FROM Guest WHERE code = ?",
      args: [code],
    });
    const name = result.rows.length > 0 ? String(result.rows[0].name) : null;
    return NextResponse.json({ ok: true, name });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ ok: false, error: msg }, { status: 500 });
  }
}
