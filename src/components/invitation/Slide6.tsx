"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { MediaSlide } from "./MediaSlide";

const BASE = "/videos";

// Link Google Maps — sementara diarahkan ke lokasi umum (Ds. Pagu, Wates,
// Kediri). Tinggal ganti URL-nya kalau titik koordinat sudah fix.
const MAPS_AKAD =
  "https://www.google.com/maps/search/?api=1&query=Ds.+Pagu%2C+Wates%2C+Kediri%2C+Jawa+Timur";
const MAPS_RESEPSI =
  "https://www.google.com/maps/search/?api=1&query=Kediaman+Mempelai+Wanita%2C+Ds.+Pagu%2C+Wates%2C+Kediri";

/** Tombol maps kecil — diposisikan tepat di bawah alamat baked-in video. */
function MapsButton({ href, label }: { href: string; label: string }) {
  return (
    <motion.a
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.3 }}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Buka Google Maps untuk acara ${label}`}
      className="absolute left-1/2 top-[76%] inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-[#c9a97a]/50 bg-white/90 px-4 py-2 font-latin text-[0.62rem] font-medium uppercase tracking-[0.16em] text-[#1e5245] shadow-[0_8px_20px_-6px_rgba(80,60,30,0.45)] backdrop-blur-sm transition-colors hover:border-[#1e5245]/60 hover:bg-white hover:text-[#163f35]"
    >
      <MapPin className="size-3.5" />
      <span>Lihat Maps</span>
    </motion.a>
  );
}

/**
 * SLIDE 6 — Detail Acara (Akad & Resepsi).
 * Dua video 1080x1420 dengan seluruh detail (nama acara, tanggal, pukul,
 * alamat) sudah baked-in. Overlay hanya tombol "Lihat Maps" kecil di bawah
 * alamat masing-masing acara.
 *
 * Video di-serve lokal (/videos) versi faststart biar play-nya instan,
 * nggak nunggu download penuh seperti versi jsDelivr (moov di ujung file).
 */
export default function Slide6() {
  return (
    <>
      <MediaSlide
        src={`${BASE}/SLIDE-61.mp4`}
        kind="video"
        poster="/posters/slide61.jpg"
        bg="bg-gradient-to-b from-[#dac4a3] to-[#bea376]"
        alt="Detail acara Akad Nikah"
      >
        <MapsButton href={MAPS_AKAD} label="Akad Nikah" />
      </MediaSlide>

      <MediaSlide
        src={`${BASE}/SLIDE-62.mp4`}
        kind="video"
        poster="/posters/slide62.jpg"
        bg="bg-gradient-to-b from-[#dac4a3] to-[#bea376]"
        alt="Detail acara Resepsi"
      >
        <MapsButton href={MAPS_RESEPSI} label="Resepsi" />
      </MediaSlide>
    </>
  );
}
