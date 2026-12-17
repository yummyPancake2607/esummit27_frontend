"use client";

import { useState, type RefObject } from "react";
import Image from "next/image";
import Link from "next/link";
import { publicNavigation } from "@/config/navigation";
import styles from "./HomeHero.module.css";

export type ShutterState = "closed" | "opening" | "open";

interface HomeHeroProps {
  shutterState?: ShutterState;
  headingRef?: RefObject<HTMLHeadingElement | null>;
}

const heroNavLinks = publicNavigation.filter((item) => item.href !== "/gallery");

export function HomeHero({ shutterState = "open", headingRef }: HomeHeroProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <section
      className={styles.hero}
      data-state={shutterState}
      aria-labelledby="home-heading"
      aria-hidden={shutterState !== "open"}
      inert={shutterState !== "open"}
    >
      <header className={styles.header}>
        <a href="#hero-content" className="sr-only focus:not-sr-only">
          Skip to hero content
        </a>

        <Link href="/" className={styles.brandLink} aria-label="E-Summit 2027 Home">
          <span className={styles.wordmarkLockup}>
            <span className={styles.brandEyebrow}>IIIT NAGPUR&apos;S</span>
            <Image
              src="/images/homepage/esummit-wordmark.png"
              alt="ESUMMIT"
              width={1792}
              height={768}
              priority
              className={styles.wordmarkImage}
            />
          </span>
          <Image
            src="/images/homepage/ecell-logo.png"
            alt="E-Cell IIIT Nagpur"
            width={1080}
            height={1080}
            priority
            className={styles.ecellLogo}
          />
        </Link>

        <nav className={styles.desktopNav} aria-label="Main navigation">
          <ul className={styles.navList}>
            {heroNavLinks.map(({ href, label }) => {
              const isActive = href === "/";
              return (
                <li key={href}>
                  <Link
                    href={href}
                    className={
                      isActive ? `${styles.navLink} ${styles.navLinkActive}` : styles.navLink
                    }
                    aria-current={isActive ? "page" : undefined}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          type="button"
          className={styles.menuButton}
          aria-expanded={menuOpen}
          aria-controls="home-mobile-nav"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </header>

      {menuOpen && (
        <nav id="home-mobile-nav" className={styles.mobileNav} aria-label="Mobile navigation">
          <ul className={styles.mobileNavList}>
            {heroNavLinks.map(({ href, label }) => {
              const isActive = href === "/";
              return (
                <li key={href}>
                  <Link
                    href={href}
                    className={
                      isActive
                        ? `${styles.mobileNavLink} ${styles.mobileNavLinkActive}`
                        : styles.mobileNavLink
                    }
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}

      <div id="hero-content" className={styles.heroMain}>
        <div className={styles.heroColumn}>
          <h1 id="home-heading" ref={headingRef} tabIndex={-1} className="sr-only">
            E-Summit 2027 — The Garage Edition
          </h1>

          <div className={styles.heroWordmark}>
            <Image
              src="/images/homepage/esummit-wordmark.png"
              alt=""
              aria-hidden="true"
              width={1792}
              height={768}
              priority
              className={styles.wordmarkImage}
            />
          </div>

          <p className={styles.heroYear} aria-hidden="true">
            2027
          </p>

          <div className={styles.editionBadge} aria-hidden="true">
            <div className={styles.ribbonTeal} />
            <div className={styles.ribbonGold} />
            <p className={styles.editionText}>
              <span className={styles.editionWord}>The</span>
              <span className={styles.garageWord}>GARAGE</span>
              <span className={styles.editionWord}>edition</span>
            </p>
          </div>
        </div>
      </div>

      <div className={styles.goldGear} aria-hidden="true">
        <Image
          src="/images/homepage/hero-gear-gold.png"
          alt=""
          width={1024}
          height={1024}
          priority
          className={styles.wordmarkImage}
        />
      </div>

      <div className={styles.largeGear} aria-hidden="true">
        <Image
          src="/images/homepage/hero-gear-large.png"
          alt=""
          width={2160}
          height={2160}
          priority
          className={styles.wordmarkImage}
        />
      </div>
    </section>
  );
}
