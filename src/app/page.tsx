import GuestManager from "@/components/invitation/GuestManager";
import Invitation from "@/components/invitation/Invitation";

/**
 * Undangan digital Maestro & Farida.
 *  • `/`           → undangan (cover + slide 2-9, scroll ke bawah)
 *  • `/?manage`    → dashboard kelola tamu (guest manager)
 *
 * `page.tsx` ini server component: query param dibaca di server biar
 * routing-nya presisi tanpa flash konten yang salah di client.
 */
export default async function Home({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  if (params.manage !== undefined) {
    return <GuestManager />;
  }
  return <Invitation />;
}
