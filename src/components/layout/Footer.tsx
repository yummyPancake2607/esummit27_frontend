"use client";

import { usePathname } from "next/navigation";
import { site } from "@/config/site";

export function Footer() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <footer
      className={
        isHome
          ? "site-footer border-t border-white/10 bg-[#26282a] px-6 py-4 text-sm text-neutral-400"
          : "site-footer border-t p-4"
      }
    >
      {site.name}
    </footer>
  );
}
