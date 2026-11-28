"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MediaSlide } from "./MediaSlide";

const BG_IMAGE =
  "https://cdn.jsdelivr.net/gh/Redpannnn/aset-memoraa@main/MEDIA%20TROPICAL%20GARDEN/SLIDE-5.jpg";

/** Sabtu, 10 Juli 2027 pukul 08.00 WIB (sesuai desain slide acara). */
const TARGET_DATE = new Date("2027-07-10T08:00:00+07:00").getTime();

// Pusat kotak putih (Hari/Jam/Menit/Detik) hasil sampling pixel presisi
// terhadap image 1080x1180 — dalam % terhadap wrapper image.
const BOX_X = [19.4, 40.05, 60.65, 81.34];
const LABELS = ["Hari", "Jam", "Menit", "Detik"];

function getCountdown(): [number, number, number, number] {
  const diff = Math.max(0, TARGET_DATE - Date.now());
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return [days, hours, minutes, seconds];
}

/**
 * SLIDE 5 — Save The Date + countdown.
 * Image 1080x1180 berisi desain "Save The Date" dengan 4 kotak putih kosong
 * berlabel Hari/Jam/Menit/Detik (label baked-in). Angka countdown di-overlay
 * tepat di tengah kotak — posisi % di-anchor ke wrapper image (@container)
 * supaya akurat di semua ukuran layar; font angka pakai satuan cqw biar
 * proporsional mengikuti lebar image.
 *
 * CATATAN: angka dipakai plain <span> (bukan motion) karena framer-motion
 * me-override property transform — translate(-50%,-50%) buat centering
 * bakal hilang. Animasi fade cukup di container overlay-nya.
 */
export default function Slide5() {
  // Lazy init — dihitung saat hydration biar angka langsung akurat.
  // suppressHydrationWarning dipakai karena nilai server vs client bisa
  // beda beberapa detik (waktu berjalan), React otomatis patch.
  const [time, setTime] = useState<[number, number, number, number]>(getCountdown);

  useEffect(() => {
    const timer = setInterval(() => setTime(getCountdown()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <MediaSlide
      src={BG_IMAGE}
      kind="image"
      bg="bg-gradient-to-b from-[#ecdcc3] via-[#d9c096] to-[#c1a577]"
      alt="Save The Date — Sabtu, 10 Juli 2027"
      wrapperClassName="@container"
    >
      {/* Overlay angka countdown di dalam kotak-kotak putih */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="pointer-events-none absolute inset-0"
      >
        {BOX_X.map((x, i) => (
          <span
            key={LABELS[i]}
            suppressHydrationWarning
            className="absolute font-serif-display font-semibold tabular-nums text-[#1e5245] text-[6.2cqw] leading-none"
            style={{
              left: `${x}%`,
              top: "85.1%",
              transform: "translate(-50%, -50%)",
            }}
          >
            {String(time[i]).padStart(2, "0")}
          </span>
        ))}
      </motion.div>
    </MediaSlide>
  );
}
