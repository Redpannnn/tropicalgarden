"use client";

import { motion } from "framer-motion";
import { Disc3, VolumeX } from "lucide-react";
import { useInvitation } from "@/lib/invitation-store";

/**
 * Tombol musik melayang — muncul setelah undangan dibuka.
 * Musik latar auto-play saat tamu klik "Buka Undangan" (dipanggil langsung
 * di click handler lewat store). Tombol ini buat mute/unmute: ikon disc
 * muter terus saat musik jalan, ikon mute saat berhenti.
 */
export default function MusicPlayer() {
  const playing = useInvitation((s) => s.musicPlaying);
  const toggleMusic = useInvitation((s) => s.toggleMusic);

  return (
    <motion.button
      type="button"
      onClick={toggleMusic}
      aria-label={playing ? "Matikan musik latar" : "Putar musik latar"}
      aria-pressed={playing}
      title={playing ? "Matikan musik" : "Putar musik"}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-5 right-5 z-50 flex size-11 items-center justify-center rounded-full border border-white/35 bg-[#1e5245]/90 text-white shadow-[0_10px_28px_-6px_rgba(0,0,0,0.55)] backdrop-blur-sm transition-colors hover:bg-[#163f35] sm:right-[calc(50%_-_14rem)]"
    >
      <motion.span
        className="flex"
        animate={playing ? { rotate: 360 } : { rotate: 0 }}
        transition={
          playing
            ? { repeat: Infinity, duration: 4, ease: "linear" }
            : { duration: 0.25 }
        }
      >
        {playing ? (
          <Disc3 className="size-5" aria-hidden />
        ) : (
          <VolumeX className="size-5" aria-hidden />
        )}
      </motion.span>
    </motion.button>
  );
}
