"use client";

/**
 * SLIDE 2 — Video animasi garden arch (dekoratif, tanpa teks overlay).
 * Rasio asli 1080x1920 (9:16 persis) — aman untuk object-cover full-bleed.
 * TANPA loop: begitu durasi habis, video berhenti (freeze) di frame terakhir.
 *
 * Video di-serve LOKAL (/videos) — versi faststart (moov di depan) biar
 * play langsung mulai tanpa nunggu file utuh ke-download. Versi jsDelivr
 * lama karena moov-nya di ujung file (harus download penuh dulu).
 */
export default function Slide2() {
  return (
    <section className="relative w-full overflow-hidden bg-[#cfe0d2]">
      <video
        src="/videos/SLIDE-2.mp4"
        poster="/posters/slide2.jpg"
        autoPlay
        muted
        playsInline
        preload="auto"
        className="block h-auto w-full object-contain"
        aria-label="Animasi taman dekoratif"
      />
    </section>
  );
}
