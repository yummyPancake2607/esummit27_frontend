"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { publicNavigation } from "@/config/navigation";
import { ESummitLogo } from "@/features/home/components/ESummitLogo";

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="site-navbar">
      <a href="#main" className="sr-only focus:not-sr-only">Skip to content</a>
      <div className="site-navbar-inner">
        <Link className="site-brand" href="/" aria-label="E-Summit, home">
          <ESummitLogo />
        </Link>
        <nav aria-label="Main navigation">
          <ul className="site-nav-list">
            {publicNavigation.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={
                    pathname === href || (href !== "/" && pathname.startsWith(`${href}/`))
                      ? "page"
                      : undefined
                  }
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
