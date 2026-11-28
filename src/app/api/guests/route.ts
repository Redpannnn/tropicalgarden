import { NextRequest, NextResponse } from "next/server";
import { getDb, genId, ensureSchema } from "@/lib/db";

/** GET /api/guests — daftar semua tamu. */
export async function GET() {
  try {
    const db = getDb();
    await ensureSchema(db);
    const result = await db.execute(
      "SELECT id, code, name, createdAt FROM Guest ORDER BY createdAt DESC"
    );
    const rows = result.rows.map((r) => ({
      id: String(r.id),
      code: String(r.code),
      name: String(r.name),
      createdAt: String(r.createdAt),
    }));
    return NextResponse.json({ ok: true, rows });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ ok: false, error: msg }, { status: 500 });
  }
}

/** POST /api/guests — tambah tamu.
 *  • { code, name }            → single
 *  • { guests: [{code, name}]} → bulk
 *  Code kosong = auto dari nama. Code tabrakan = di-suffix angka.
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const db = getDb();
    await ensureSchema(db);

    /** Cari code yang belum dipakai (cek DB + batch). */
    const takenCodes = new Set<string>();
    const uniqueCode = async (base: string): Promise<string> => {
      let finalCode = base;
      let attempt = 1;
      while (takenCodes.has(finalCode)) {
        attempt++;
        finalCode = `${base}${attempt}`;
      }
      // cek ke DB
      let existing = await db.execute({
        sql: "SELECT 1 FROM Guest WHERE code = ?",
        args: [finalCode],
      });
      while (existing.rows.length > 0) {
        attempt++;
        finalCode = `${base}${attempt}`;
        existing = await db.execute({
          sql: "SELECT 1 FROM Guest WHERE code = ?",
          args: [finalCode],
        });
      }
      takenCodes.add(finalCode);
      return finalCode;
    };

    // ── Bulk mode ──
    if (Array.isArray(body?.guests)) {
      const added: { id: string; code: string; name: string }[] = [];
      const errors: string[] = [];

      for (let i = 0; i < body.guests.length; i++) {
        const g = body.guests[i];
        const name = typeof g?.name === "string" ? g.name.trim() : "";
        if (!name) {
          errors.push(`Baris ${i + 1}: nama kosong`);
          continue;
        }
        const rawCode =
          typeof g?.code === "string" ? g.code.trim().toLowerCase() : "";
        const base = rawCode || name.toLowerCase().replace(/\s+/g, "");
        const code = await uniqueCode(base);
        const id = genId();
        await db.execute({
          sql: "INSERT INTO Guest (id, code, name, createdAt) VALUES (?, ?, ?, ?)",
          args: [id, code, name, new Date().toISOString()],
        });
        added.push({ id, code, name });
      }

      return NextResponse.json({ ok: true, added: added.length, errors, guests: added });
    }

    // ── Single mode ──
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const rawCode =
      typeof body?.code === "string" ? body.code.trim().toLowerCase() : "";
    if (!name) {
      return NextResponse.json({ ok: false, error: "Nama wajib diisi." }, { status: 400 });
    }
    const base = rawCode || name.toLowerCase().replace(/\s+/g, "");
    const code = await uniqueCode(base);
    const id = genId();
    await db.execute({
      sql: "INSERT INTO Guest (id, code, name, createdAt) VALUES (?, ?, ?, ?)",
      args: [id, code, name, new Date().toISOString()],
    });
    return NextResponse.json({ ok: true, guest: { id, code, name } });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ ok: false, error: msg }, { status: 500 });
  }
}

/** PUT /api/guests?id=xxx — update nama (dan optional code). */
export async function PUT(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ ok: false, error: "ID wajib diisi." }, { status: 400 });
    }
    const body = await req.json();
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const newCode =
      typeof body?.code === "string" ? body.code.trim().toLowerCase() : "";
    if (!name) {
      return NextResponse.json({ ok: false, error: "Nama wajib diisi." }, { status: 400 });
    }

    const db = getDb();
    await ensureSchema(db);

    const existing = await db.execute({
      sql: "SELECT id, code FROM Guest WHERE id = ?",
      args: [id],
    });
    if (existing.rows.length === 0) {
      return NextResponse.json({ ok: false, error: "Tamu tidak ditemukan." }, { status: 404 });
    }

    if (newCode) {
      const oldCode = String(existing.rows[0].code);
      if (newCode !== oldCode) {
        const dup = await db.execute({
          sql: "SELECT 1 FROM Guest WHERE code = ? AND id != ?",
          args: [newCode, id],
        });
        if (dup.rows.length > 0) {
          return NextResponse.json(
            { ok: false, error: `Code "${newCode}" sudah dipakai tamu lain.` },
            { status: 409 }
          );
        }
        await db.execute({
          sql: "UPDATE Guest SET name = ?, code = ? WHERE id = ?",
          args: [name, newCode, id],
        });
        return NextResponse.json({ ok: true, guest: { id, name, code: newCode } });
      }
    }

    await db.execute({ sql: "UPDATE Guest SET name = ? WHERE id = ?", args: [name, id] });
    return NextResponse.json({ ok: true, guest: { id, name } });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ ok: false, error: msg }, { status: 500 });
  }
}

/** DELETE /api/guests?id=xxx */
export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ ok: false, error: "ID wajib diisi." }, { status: 400 });
    }
    const db = getDb();
    await ensureSchema(db);
    await db.execute({ sql: "DELETE FROM Guest WHERE id = ?", args: [id] });
    return NextResponse.json({ ok: true });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ ok: false, error: msg }, { status: 500 });
  }
}
