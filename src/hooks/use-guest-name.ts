"use client";

import { useEffect, useState } from "react";

/**
 * Resolve nama tamu dari URL undangan.
 *
 *  • ?to=budi       → lookup ke DB → "Budi Santoso" (jika code terdaftar)
 *  • ?to=Budi+Santo → tidak terdaftar → tampil literal "Budi Santo"
 *  • (tanpa ?to=)   → default "Tamu Undangan"
 */
export function useGuestName(): string {
  const [name, setName] = useState("Tamu Undangan");

  useEffect(() => {
    const raw = new URLSearchParams(window.location.search).get("to");
    if (!raw) return;
    const decoded = raw.trim();
    if (!decoded) return;

    let active = true;
    fetch(`/api/guests/lookup?code=${encodeURIComponent(decoded.toLowerCase())}`)
      .then((r) => r.json())
      .then((data) => {
        if (active) setName(data?.name ?? decoded);
      })
      .catch(() => {
        if (active) setName(decoded);
      });
    return () => {
      active = false;
    };
  }, []);

  return name;
}
