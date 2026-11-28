"use client";

import { MediaSlide } from "./MediaSlide";

/**
 * SLIDE 4 — Video Bride & Groom (teks mempelai baked-in).
 * Rasio asli 1080x1920. Ditampilkan utuh (no-crop) dengan backdrop putih
 * krem yang nyambung dengan tepi atas/bawah video.
 */
export default function Slide4() {
  return (
    <MediaSlide
      src="/videos/SLIDE-4.mp4"
      kind="video"
      poster="/posters/slide4.jpg"
      bg="bg-gradient-to-b from-[#e5cfaa] via-[#f6f2ea] to-white"
      alt="Video profil mempelai Maestro & Farida"
    />
  );
}
