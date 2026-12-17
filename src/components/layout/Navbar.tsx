"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { publicNavigation } from "@/config/navigation";

export function Navbar() {
  const pathname = usePathname();
  if (pathname === "/") return null;

  return (
    <header className="site-navbar border-b p-4">
      <a href="#main" className="sr-only focus:not-sr-only">Skip to content</a>
      <nav aria-label="Main navigation">
        <ul className="flex flex-wrap gap-4">
          {publicNavigation.map(({ href, label }) => (
            <li key={href}><Link href={href}>{label}</Link></li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
