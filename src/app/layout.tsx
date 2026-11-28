import type { Metadata, Viewport } from "next";
import {
  Geist,
  Geist_Mono,
  Playfair_Display,
  Cormorant_Garamond,
  Cinzel,
  Great_Vibes,
} from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Font undangan (identik dengan repo referensi ngunduhmantu):
// Playfair Display, Cormorant Garamond, Cinzel, Great Vibes.
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Wedding of Maestro & Farida",
  description:
    "Undangan pernikahan Maestro & Farida. Sabtu, 10 Juli 2027 di Kediaman Mempelai Wanita, Ds. Pagu, Wates, Kediri. Dengan memohon rahmat dan ridho Tuhan Yang Maha Esa, kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan memberikan doa restu.",
  keywords: ["undangan pernikahan", "wedding invitation", "Maestro & Farida"],
  openGraph: {
    title: "The Wedding of Maestro & Farida",
    description:
      "Undangan pernikahan Maestro & Farida — Sabtu, 10 Juli 2027. Kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan memberikan doa restu.",
    siteName: "The Wedding of Maestro & Farida",
    type: "website",
    images: [
      {
        url: "https://cdn.jsdelivr.net/gh/Redpannnn/aset-memoraa@main/MEDIA%20TROPICAL%20GARDEN/SLIDE-1.jpg",
        width: 1080,
        height: 1920,
        alt: "Maestro & Farida",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Wedding of Maestro & Farida",
    description: "Undangan pernikahan Maestro & Farida — Sabtu, 10 Juli 2027.",
    images: [
      "https://cdn.jsdelivr.net/gh/Redpannnn/aset-memoraa@main/MEDIA%20TROPICAL%20GARDEN/SLIDE-1.jpg",
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#27372c",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} ${cormorant.variable} ${cinzel.variable} ${greatVibes.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
