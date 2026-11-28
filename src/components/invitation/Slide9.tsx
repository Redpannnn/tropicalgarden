"use client";

import { MediaSlide } from "./MediaSlide";

/**
 * SLIDE 9 — Penutup.
 * Image 1080x1920 berisi foto + ucapan terima kasih + "Maestro & Farida"
 * (semua baked-in). Ditampilkan utuh (no-crop) supaya teks penutup kebaca,
 * dengan backdrop hijau tua nyambung ke tepi image.
 */
export default function Slide9() {
  return (
    <MediaSlide
      src="https://cdn.jsdelivr.net/gh/Redpannnn/aset-memoraa@main/MEDIA%20TROPICAL%20GARDEN/SLIDE-9.jpg"
      kind="image"
      bg="bg-gradient-to-b from-[#386153] to-[#27372c]"
      alt="Penutup ucapan terima kasih Maestro & Farida"
      eager
    />
  );
}
