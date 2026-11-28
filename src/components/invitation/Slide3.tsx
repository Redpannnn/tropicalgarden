"use client";

import { MediaSlide } from "./MediaSlide";

/**
 * SLIDE 3 — Video ayat QS. Ar-Rum:21 (teks baked-in di video).
 * Rasio asli 1080x1620. Wajib utuh (no-crop) supaya ayat kebaca penuh;
 * sisa area diisi gradient hijau tua yang disampling dari tepi video.
 */
export default function Slide3() {
  return (
    <MediaSlide
      src="/videos/SLIDE-3.mp4"
      kind="video"
      poster="/posters/slide3.jpg"
      bg="bg-gradient-to-b from-[#3b6b5d] to-[#336655]"
      alt="Video ayat suci QS. Ar-Rum 21"
    />
  );
}
