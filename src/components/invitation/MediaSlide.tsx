"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Slide media reusable — video/image dengan teks baked-in dari desainer.
 * Media tampil utuh (w-full, tinggi mengikuti rasio asli — TIDAK di-stretch
 * ke tinggi layar & TIDAK di-crop) dan section-nya persis setinggi media.
 * Jadi antar slide TIDAK ada jeda / band background tambahan — halaman
 * mengalir seperti satu strip panjang sesuai ukuran gambar aslinya.
 * Bg gradient tetap dipasang sebagai fallback selama media loading.
 *
 * Overlay (children) diposisikan relatif terhadap wrapper media → posisi %
 * selalu akurat mengikuti desain asli, apa pun lebar layar.
 */
export function MediaSlide({
  src,
  kind,
  poster,
  bg,
  children,
  eager = false,
  alt = "",
  mediaClassName = "",
  wrapperClassName = "",
}: {
  src: string;
  kind: "video" | "image";
  /** poster frame (khusus video) biar nggak flash hitam sebelum load */
  poster?: string;
  /** kelas background section, mis. "bg-gradient-to-b from-[#3b6b5d] to-[#336655]" */
  bg: string;
  /** overlay di atas media, anchor ke wrapper media (pakai % posisi) */
  children?: ReactNode;
  /** preload eager untuk video pertama yang kelihatan */
  eager?: boolean;
  alt?: string;
  mediaClassName?: string;
  /** kelas tambahan buat wrapper media (mis. "@container" buat overlay cqw) */
  wrapperClassName?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  // Autoplay saat terlihat, pause saat keluar viewport — hemat resource
  // karena ada beberapa video dalam satu halaman scroll.
  useEffect(() => {
    if (kind !== "video") return;
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {
            /* autoplay bisa diblokir — diabaikan */
          });
        } else {
          video.pause();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [kind]);

  return (
    <section className={`relative w-full overflow-hidden ${bg}`}>
      <div className={`relative w-full ${wrapperClassName}`}>
        {kind === "video" ? (
          <video
            ref={videoRef}
            src={src}
            poster={poster}
            autoPlay
            muted
            loop
            playsInline
            preload={eager ? "auto" : "metadata"}
            className={`block h-auto w-full object-contain ${mediaClassName}`}
            aria-label={alt || "Video undangan pernikahan"}
          />
        ) : (
          <img
            src={src}
            alt={alt || "Ilustrasi undangan pernikahan"}
            className={`block h-auto w-full object-contain ${mediaClassName}`}
            loading={eager ? "eager" : "lazy"}
          />
        )}
        {children}
      </div>
    </section>
  );
}
