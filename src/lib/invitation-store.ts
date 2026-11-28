import { create } from "zustand";

/**
 * State undangan — cover (slide 1) SELALU tampil setiap halaman dibuka /
 * di-reload (nggak ada persistence). Cover baru hilang setelah tamu klik
 * tombol "Buka Undangan", lalu lanjut scroll ke slide 2 dst.
 */

const MUSIC_URL =
  "https://inv.punakawandigital.id/wp-content/uploads/2026/06/in-my-imagination-mp3cut.net_.mp3";

/**
 * Singleton audio (dibuat imperatif, bukan elemen JSX) supaya `play()`
 * bisa dipanggil LANGSUNG di dalam click handler "Buka Undangan".
 * Safari/iOS hanya mengizinkan audio bersuara kalau play() dipanggil
 * dalam konteks user gesture — lewat useEffect/propagation sering
 * kehilangan gesture context dan diblokir.
 */
let audioEl: HTMLAudioElement | null = null;
function getAudio(): HTMLAudioElement {
  if (!audioEl) {
    audioEl = new Audio(MUSIC_URL);
    audioEl.loop = true;
    audioEl.preload = "auto";
    audioEl.volume = 0.65;
  }
  return audioEl;
}

interface InvitationState {
  /** apakah undangan sudah dibuka (tombol "Buka Undangan" di cover) */
  opened: boolean;
  /** status musik latar (untuk ikon tombol toggle) */
  musicPlaying: boolean;
  /** buka undangan — cover hilang + mulai play musik latar */
  openInvitation: () => void;
  /** toggle play/pause musik (tombol melayang) */
  toggleMusic: () => void;
}

export const useInvitation = create<InvitationState>((set) => ({
  opened: false,
  musicPlaying: false,
  openInvitation: () => {
    set({ opened: true });
    // Auto play musik langsung dari click handler (user gesture).
    const audio = getAudio();
    audio
      .play()
      .then(() => set({ musicPlaying: true }))
      .catch(() => set({ musicPlaying: false }));
  },
  toggleMusic: () => {
    const audio = getAudio();
    if (audio.paused) {
      audio
        .play()
        .then(() => set({ musicPlaying: true }))
        .catch(() => set({ musicPlaying: false }));
    } else {
      audio.pause();
      set({ musicPlaying: false });
    }
  },
}));
