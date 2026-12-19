"use client";

import { useEffect, useRef, type RefObject } from "react";
import Image from "next/image";
import styles from "./HomeHero.module.css";

export type ShutterState = "closed" | "opening" | "open";

interface HomeHeroProps {
  shutterState?: ShutterState;
  headingRef?: RefObject<HTMLHeadingElement | null>;
}

export function HomeHero({ shutterState = "open", headingRef }: HomeHeroProps) {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    function updateScrollMotion() {
      frame = 0;
      if (!hero) return;
      if (motionQuery.matches) {
        hero.style.setProperty("--hero-bg-shift", "0px");
        return;
      }
      const scrollY = Math.max(0, window.scrollY);
      hero.style.setProperty("--hero-bg-shift", `${Math.min(scrollY * 0.14, 120).toFixed(2)}px`);
    }

    function handleScroll() {
      if (!frame) frame = requestAnimationFrame(updateScrollMotion);
    }

    updateScrollMotion();
    window.addEventListener("scroll", handleScroll, { passive: true });
    motionQuery.addEventListener("change", updateScrollMotion);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handleScroll);
      motionQuery.removeEventListener("change", updateScrollMotion);
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className={styles.hero}
      data-state={shutterState}
      aria-labelledby="home-heading"
      aria-hidden={shutterState !== "open"}
      inert={shutterState !== "open"}
    >
      <div className={styles.heroBackdrop} aria-hidden="true" />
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
            <div className={styles.ribbonTeal}>
              <span className={styles.tealStripesLeft} />
              <span className={styles.tealStripesRight} />
            </div>

            <div className={styles.ribbonGold}>
              <span className={styles.goldSheen} />
              <span className={styles.goldInnerFrame} />
              <span className={`${styles.rivet} ${styles.rivetTl}`} />
              <span className={`${styles.rivet} ${styles.rivetTr}`} />
              <span className={`${styles.rivet} ${styles.rivetBl}`} />
              <span className={`${styles.rivet} ${styles.rivetBr}`} />
            </div>

            <p className={styles.editionText}>
              <span className={styles.editionWord}>The</span>
              <span className={styles.garageHousing}>
                <span className={styles.garageGlow} aria-hidden="true">
                  GARAGE
                </span>
                <span className={styles.garageWord}>GARAGE</span>
              </span>
              <span className={styles.editionWord}>edition</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
