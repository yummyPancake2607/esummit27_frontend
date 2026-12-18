"use client";

import { type RefObject } from "react";
import Image from "next/image";
import styles from "./HomeHero.module.css";

export type ShutterState = "closed" | "opening" | "open";

interface HomeHeroProps {
  shutterState?: ShutterState;
  headingRef?: RefObject<HTMLHeadingElement | null>;
}

export function HomeHero({ shutterState = "open", headingRef }: HomeHeroProps) {
  return (
    <section
      className={styles.hero}
      data-state={shutterState}
      aria-labelledby="home-heading"
      aria-hidden={shutterState !== "open"}
      inert={shutterState !== "open"}
    >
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
