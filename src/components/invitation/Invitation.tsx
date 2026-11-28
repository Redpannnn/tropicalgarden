"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useInvitation } from "@/lib/invitation-store";
import Slide1Cover from "@/components/invitation/Slide1Cover";
import Slide2 from "@/components/invitation/Slide2";
import Slide3 from "@/components/invitation/Slide3";
import Slide4 from "@/components/invitation/Slide4";
import Slide5 from "@/components/invitation/Slide5";
import Slide6 from "@/components/invitation/Slide6";
import Slide7 from "@/components/invitation/Slide7";
import Slide8 from "@/components/invitation/Slide8";
import Slide9 from "@/components/invitation/Slide9";
import MusicPlayer from "@/components/invitation/MusicPlayer";

/**
 * Undangan: cover (slide 1) SELALU tampil setiap halaman dibuka/di-reload.
 * Setelah tombol "Buka Undangan" diklik, cover hilang dan slide 2 sampai
 * akhir cukup di-scroll ke bawah.
 */
export default function Invitation() {
  const opened = useInvitation((s) => s.opened);

  return (
    <main className="min-h-dvh w-full bg-[#27372c]">
      {/* Musik latar — tombol toggle melayang, muncul setelah undangan dibuka.
          Audio-nya auto-play langsung dari click handler "Buka Undangan". */}
      {opened && <MusicPlayer />}

      {/* Kolom undangan — di desktop tampil seperti kartu phone di tengah */}
      <div className="relative mx-auto flex min-h-dvh w-full max-w-[480px] flex-col bg-white shadow-[0_0_80px_rgba(0,0,0,0.5)]">
        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.div
              key="cover"
              exit={{ opacity: 0, scale: 1.03 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="h-dvh w-full"
            >
              <Slide1Cover />
            </motion.div>
          ) : (
            <motion.div
              key="content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, ease: "easeInOut" }}
              className="flex w-full flex-1 flex-col"
            >
              <Slide2 />
              <Slide3 />
              <Slide4 />
              <Slide5 />
              <Slide6 />
              <Slide7 />
              <Slide8 />
              <Slide9 />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
