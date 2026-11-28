"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Check, CircleHelp, Loader2, Send, X } from "lucide-react";
import { format } from "date-fns";
import { id as localeId } from "date-fns/locale";
import { useToast } from "@/hooks/use-toast";
import { useGuestName } from "@/hooks/use-guest-name";

const BG_IMAGE =
  "https://inv.punakawandigital.id/wp-content/uploads/2026/06/BACKGROUND2-GREEN-PII.webp";

type Attendance = "hadir" | "tidak" | "ragu";

type RsvpRow = {
  id: string;
  name: string;
  attendance: string;
  count: number;
  message: string | null;
  createdAt: string;
};

const ATTENDANCE_OPTIONS: { value: Attendance; label: string; icon: typeof Check }[] = [
  { value: "hadir", label: "Hadir", icon: Check },
  { value: "tidak", label: "Tidak Hadir", icon: X },
  { value: "ragu", label: "Masih Ragu", icon: CircleHelp },
];

function attendanceBadge(attendance: string) {
  switch (attendance) {
    case "hadir":
      return "bg-green-100 text-green-800 ring-green-300";
    case "tidak":
      return "bg-red-100 text-red-700 ring-red-300";
    default:
      return "bg-amber-100 text-amber-800 ring-amber-300";
  }
}

function attendanceLabel(attendance: string) {
  switch (attendance) {
    case "hadir":
      return "Hadir";
    case "tidak":
      return "Tidak Hadir";
    default:
      return "Masih Ragu";
  }
}

/**
 * SLIDE 8 — RSVP: form konfirmasi kehadiran + ucapan, dan daftar ucapan
 * yang sudah masuk. Background toile hijau sama dengan slide galeri.
 */
export default function Slide8() {
  const guestName = useGuestName();
  const { toast } = useToast();

  const [nameOverride, setNameOverride] = useState<string | null>(null);
  const name = nameOverride ?? guestName;
  const [attendance, setAttendance] = useState<Attendance>("hadir");
  const [count, setCount] = useState(1);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [rows, setRows] = useState<RsvpRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  const fetchRows = useCallback(async () => {
    setLoadError(false);
    try {
      const res = await fetch("/api/rsvp", { cache: "no-store" });
      const data = await res.json().catch(() => ({}));
      if (data?.ok && Array.isArray(data.rows)) {
        setRows(data.rows);
      } else {
        setLoadError(true);
      }
    } catch {
      setLoadError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRows();
  }, [fetchRows]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    const finalName = name.trim();
    if (!finalName) {
      toast({
        title: "Nama masih kosong",
        description: "Isi nama dulu ya sebelum kirim konfirmasi.",
      });
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: finalName,
          attendance,
          count: attendance === "hadir" ? count : 0,
          message: message.trim() || null,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data?.ok) {
        setSubmitted(true);
        setMessage("");
        await fetchRows();
        toast({
          title: "Konfirmasi terkirim",
          description: "Terima kasih atas konfirmasi & doa restunya.",
        });
      } else {
        toast({
          title: "Gagal mengirim",
          description: data?.error || "Coba lagi sebentar ya.",
        });
      }
    } catch {
      toast({
        title: "Gagal terhubung ke server",
        description: "Periksa koneksi internet lalu coba lagi.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="relative min-h-dvh w-full overflow-hidden bg-[#eef3ec]">
      {/* Toile hijau — area atas transparan, jadi section butuh bg solid */}
      <img
        src={BG_IMAGE}
        alt=""
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-bottom"
        loading="lazy"
      />

      <div className="relative z-10 mx-auto w-full max-w-[24rem] px-6 py-16">
        {/* Judul */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="mb-8 text-center"
        >
          <h2 className="font-wedding text-[3rem] leading-none text-[#1e5245]">
            RSVP
          </h2>
          <p className="font-script mt-1.5 text-[0.85rem] text-[#3f5148]">
            Konfirmasi kehadiran &amp; ucapan
          </p>
          <span
            aria-hidden
            className="mx-auto mt-4 block h-px w-24 bg-gradient-to-r from-transparent via-[#1e5245]/40 to-transparent"
          />
        </motion.div>

        {/* Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="rounded-3xl bg-white/85 p-5 shadow-[0_18px_45px_-15px_rgba(30,82,69,0.4)] ring-1 ring-[#1e5245]/15 backdrop-blur-sm sm:p-6"
        >
          {submitted && (
            <div className="mb-4 flex items-start gap-2.5 rounded-xl bg-green-50 px-3.5 py-3 ring-1 ring-green-200">
              <Check className="mt-0.5 size-4 shrink-0 text-green-600" />
              <p className="text-[0.78rem] leading-relaxed text-green-800">
                Terima kasih! Konfirmasimu sudah kami terima. Sampai jumpa di
                hari bahagia kami.
              </p>
            </div>
          )}

          {/* Nama */}
          <label className="mb-1.5 block font-latin text-[0.62rem] font-medium uppercase tracking-[0.18em] text-[#3f5148]">
            Nama
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => {
              setNameOverride(e.target.value);
              setSubmitted(false);
            }}
            placeholder="Tulis nama lengkap"
            className="mb-4 w-full rounded-xl border border-[#1e5245]/20 bg-white/80 px-3.5 py-2.5 font-script text-[0.95rem] text-[#27443a] placeholder:text-[#3f5148]/40 focus:border-[#1e5245]/60 focus:outline-none focus:ring-2 focus:ring-[#1e5245]/20"
          />

          {/* Kehadiran */}
          <span className="mb-1.5 block font-latin text-[0.62rem] font-medium uppercase tracking-[0.18em] text-[#3f5148]">
            Konfirmasi Kehadiran
          </span>
          <div
            role="radiogroup"
            aria-label="Konfirmasi kehadiran"
            className="mb-4 grid grid-cols-3 gap-2"
          >
            {ATTENDANCE_OPTIONS.map((opt) => {
              const Icon = opt.icon;
              const selected = attendance === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setAttendance(opt.value)}
                  className={
                    "flex h-9 items-center justify-center gap-1 rounded-full px-1 text-[0.62rem] font-medium transition-colors sm:text-[0.68rem] " +
                    (selected
                      ? "bg-[#1e5245] text-white shadow-md"
                      : "bg-white/70 text-[#3f5148] ring-1 ring-[#1e5245]/20 hover:bg-white")
                  }
                >
                  <Icon className="size-3.5" />
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>

          {/* Jumlah tamu — hanya kalau hadir */}
          {attendance === "hadir" && (
            <div className="mb-4">
              <label
                htmlFor="rsvp-count"
                className="mb-1.5 block font-latin text-[0.62rem] font-medium uppercase tracking-[0.18em] text-[#3f5148]"
              >
                Jumlah Tamu
              </label>
              <select
                id="rsvp-count"
                value={count}
                onChange={(e) => setCount(Number(e.target.value))}
                className="w-full rounded-xl border border-[#1e5245]/20 bg-white/80 px-3.5 py-2.5 font-script text-[0.95rem] text-[#27443a] focus:border-[#1e5245]/60 focus:outline-none focus:ring-2 focus:ring-[#1e5245]/20"
              >
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>
                    {n} orang
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Ucapan */}
          <label
            htmlFor="rsvp-message"
            className="mb-1.5 block font-latin text-[0.62rem] font-medium uppercase tracking-[0.18em] text-[#3f5148]"
          >
            Ucapan &amp; Doa
          </label>
          <textarea
            id="rsvp-message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tuliskan ucapan & doa restu..."
            rows={4}
            maxLength={500}
            className="mb-5 w-full resize-none rounded-xl border border-[#1e5245]/20 bg-white/80 px-3.5 py-2.5 font-script text-[0.92rem] leading-relaxed text-[#27443a] placeholder:text-[#3f5148]/40 focus:border-[#1e5245]/60 focus:outline-none focus:ring-2 focus:ring-[#1e5245]/20"
          />

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#1e5245] text-[0.7rem] font-medium uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#163f35] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <Send className="size-4" />
            )}
            Kirim Konfirmasi
          </button>
        </motion.form>

        {/* Daftar ucapan */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="mt-6 rounded-3xl bg-white/85 p-5 shadow-[0_18px_45px_-15px_rgba(30,82,69,0.4)] ring-1 ring-[#1e5245]/15 backdrop-blur-sm sm:p-6"
        >
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-serif-display text-[0.95rem] font-medium text-[#27443a]">
              Ucapan &amp; Doa
            </h3>
            <span className="font-latin text-[0.6rem] uppercase tracking-[0.18em] text-[#3f5148]/70">
              {rows.length} ucapan
            </span>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-8 text-[#3f5148]/60">
              <Loader2 className="size-5 animate-spin" />
            </div>
          ) : loadError ? (
            <div className="py-6 text-center">
              <p className="text-[0.78rem] text-red-700">
                Gagal memuat ucapan.
              </p>
              <button
                type="button"
                onClick={() => fetchRows()}
                className="mt-2 text-[0.68rem] font-medium uppercase tracking-[0.14em] text-[#1e5245] underline"
              >
                Coba lagi
              </button>
            </div>
          ) : rows.length === 0 ? (
            <p className="py-8 text-center font-script text-[0.85rem] text-[#3f5148]/70">
              Belum ada ucapan — jadilah yang pertama memberi doa restu.
            </p>
          ) : (
            <ul className="thin-scrollbar max-h-96 space-y-3 overflow-y-auto pr-1">
              {rows.map((row) => (
                <li
                  key={row.id}
                  className="rounded-2xl bg-white/70 px-3.5 py-3 ring-1 ring-[#1e5245]/10"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-serif-display text-[0.85rem] font-medium text-[#27443a]">
                      {row.name}
                    </span>
                    <span
                      className={
                        "inline-flex items-center rounded-full px-2 py-0.5 font-latin text-[0.55rem] font-medium uppercase tracking-[0.12em] ring-1 " +
                        attendanceBadge(row.attendance)
                      }
                    >
                      {attendanceLabel(row.attendance)}
                      {row.attendance === "hadir" && row.count > 1
                        ? ` • ${row.count} org`
                        : ""}
                    </span>
                  </div>
                  {row.message && (
                    <p className="mt-1.5 font-script text-[0.85rem] leading-relaxed text-[#3f5148]">
                      {row.message}
                    </p>
                  )}
                  <p className="mt-1.5 font-latin text-[0.55rem] uppercase tracking-[0.14em] text-[#3f5148]/50">
                    {format(new Date(row.createdAt), "d MMM yyyy • HH:mm", {
                      locale: localeId,
                    })}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </motion.div>
      </div>
    </section>
  );
}
