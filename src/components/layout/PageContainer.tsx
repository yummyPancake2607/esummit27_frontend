"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

export function PageContainer({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <main
      id="main"
      className={isHome ? "w-full" : "mx-auto w-full max-w-5xl space-y-4 px-4 pt-32 pb-12"}
    >
      {children}
    </main>
  );
}
