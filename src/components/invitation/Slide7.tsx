"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

const BG_IMAGE =
  "https://inv.punakawandigital.id/wp-content/uploads/2026/06/BACKGROUND2-GREEN-PII.webp";

const PHOTOS = [
  "https://cdn.jsdelivr.net/gh/Redpannnn/aset-memoraa@main/Maestro-Septi/1.jpg",
  "https://cdn.jsdelivr.net/gh/Redpannnn/aset-memoraa@main/Maestro-Septi/5.jpg",
  "https://cdn.jsdelivr.net/gh/Redpannnn/aset-memoraa@main/Maestro-Septi/6.jpg",
  "https://cdn.jsdelivr.net/gh/Redpannnn/aset-memoraa@main/Maestro-Septi/7.jpg",
  "https://cdn.jsdelivr.net/gh/Redpannnn/aset-memoraa@main/Maestro-Septi/8.jpg",
  "https://cdn.jsdelivr.net/gh/Redpannnn/aset-memoraa@main/Maestro-Septi/9.jpg",
];

/**
 * SLIDE 7 — Galeri foto.
 * Background toile hijau (webp dengan area atas transparan → butuh warna
 * dasar di belakangnya). Grid masonry 2 kolom, klik foto → lightbox.
 */
export default function Slide7() {
  const [active, setActive] = useState<string | null>(null);

  const close = useCallback(() => setActive(null), []);

  // Escape untuk tutup + lock scroll saat lightbox terbuka
  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active, close]);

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
            Galeri
          </h2>
          <p className="font-script mt-1.5 text-[0.85rem] text-[#3f5148]">
            Momen bahagia kami berdua
          </p>
          <span
            aria-hidden
            className="mx-auto mt-4 block h-px w-24 bg-gradient-to-r from-transparent via-[#1e5245]/40 to-transparent"
          />
        </motion.div>

        {/* Masonry grid */}
        <div className="columns-2 gap-3">
          {PHOTOS.map((src, i) => (
            <motion.button
              key={src}
              type="button"
              onClick={() => setActive(src)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: (i % 2) * 0.08 }}
              whileHover={{ scale: 1.025 }}
              whileTap={{ scale: 0.97 }}
              aria-label={`Lihat foto ${i + 1} lebih besar`}
              className="mb-3 block w-full cursor-zoom-in break-inside-avoid"
            >
              <img
                src={src}
                alt={`Foto Maestro & Farida ${i + 1}`}
                loading="lazy"
                className="w-full rounded-2xl border-4 border-white/90 object-cover shadow-[0_14px_30px_-12px_rgba(30,82,69,0.55)]"
              />
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label="Foto diperbesar"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={active}
                alt="Foto Maestro & Farida diperbesar"
                className="max-h-[85dvh] max-w-full rounded-xl object-contain shadow-2xl"
              />
              <button
                type="button"
                onClick={close}
                aria-label="Tutup foto"
                className="absolute -right-3 -top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#1e5245] shadow-lg transition-transform hover:scale-105"
              >
                <X className="size-4.5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
