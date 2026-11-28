"use client";

import { motion } from "framer-motion";
import { MailOpen } from "lucide-react";
import { useInvitation } from "@/lib/invitation-store";
import { useGuestName } from "@/hooks/use-guest-name";

const BG_IMAGE =
  "https://cdn.jsdelivr.net/gh/Redpannnn/aset-memoraa@main/MEDIA%20TROPICAL%20GARDEN/SLIDE-1.jpg";

// Staggered entrance animation (pola sama dengan repo referensi)
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.18, delayChildren: 0.4 } },
};
const item = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
  },
};

/**
 * SLIDE 1 — Cover.
 * Background image 1080x1920 (rasio 9:16) berisi desain lengkap termasuk
 * teks "Kepada Yth. Bapak/Ibu/ Suadara/i". Di bawah teks itu ada area kosong
 * di dalam arch (±55%–87% tinggi gambar) — di sanalah nama tamu di-overlay
 * (posisi % terhadap viewport; dengan object-cover pada layar portrait,
 * posisi vertikal % gambar = posisi % viewport).
 *
 * Tombol "Buka Undangan" → openInvitation(): cover hilang permanen
 * (slide 1 tidak muncul lagi), lanjut ke slide 2 ke bawah.
 */
export default function Slide1Cover() {
  const openInvitation = useInvitation((s) => s.openInvitation);
  const guestName = useGuestName();

  return (
    <main className="relative h-dvh w-full overflow-hidden bg-[#27372c]">
      {/* Background image */}
      <motion.img
        src={BG_IMAGE}
        alt="Cover undangan pernikahan Maestro & Farida"
        initial={{ scale: 1.06, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 h-full w-full object-cover"
        loading="eager"
        // @ts-expect-error fetchPriority valid di React 19
        fetchPriority="high"
      />

      {/* Prefetch video slide 2 — mulai buffer di background selama cover
          tampil (tamu lagi baca nama-nya), jadi pas "Buka Undangan" diklik
          video slide 2 langsung play tanpa nunggu download. */}
      <video
        src="/videos/SLIDE-2.mp4"
        preload="auto"
        muted
        playsInline
        className="pointer-events-none absolute size-1 opacity-0"
        aria-hidden
        tabIndex={-1}
      />

      {/* Konten overlay — di dalam area kosong arch */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="absolute inset-0 z-10"
      >
        {/* Nama tamu + tombol buka undangan — nama di-anchor bottom-full
            ke container tombol, jadi SELALU persis nempel di atas tombol
            dan nggak akan nabrak teks baked "Kepada Yth. Bapak/Ibu/Saudara/i"
            di atasnya, apa pun panjang namanya (nama tumbuh ke arah atas). */}
        <motion.div
          variants={item}
          className="absolute inset-x-0 top-[78.5%]"
        >
          {/* Nama tamu — persis di atas tombol buka undangan */}
          <motion.p
            variants={item}
            className="font-script absolute inset-x-0 bottom-full mb-3 px-8 text-center text-[clamp(1.3rem,5.4vw,1.9rem)] font-semibold italic leading-snug text-[#1e5245] break-words"
          >
            {guestName}
          </motion.p>

          {/* Tombol buka undangan — 40% lebih kecil dari versi awal */}
          <div className="flex justify-center px-6">
            <motion.button
              type="button"
              onClick={openInvitation}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="group inline-flex h-7 items-center justify-center gap-1.5 rounded-full border border-white/40 bg-[#1e5245]/90 px-4 font-latin text-[0.5rem] font-medium uppercase tracking-[0.2em] text-white shadow-[0_8px_20px_-8px_rgba(0,0,0,0.5)] backdrop-blur-sm transition-colors hover:border-white/60 hover:bg-[#163f35]"
            >
              <MailOpen className="size-3 transition-transform group-hover:-rotate-6" />
              <span>Buka Undangan</span>
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </main>
  );
}
