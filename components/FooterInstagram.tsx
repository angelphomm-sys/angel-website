"use client";
import { usePathname } from "next/navigation";

// Instagram shows in the footer only on the photography page; everywhere else LinkedIn is the one social link (Angel, 2026-12-08).
export function FooterInstagram({ href, className }: { href: string; className: string }) {
  const path = usePathname();
  if (!path?.startsWith("/photography")) return null;
  return <a href={href} target="_blank" rel="noopener noreferrer" className={className}>Instagram</a>;
}
