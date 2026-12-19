"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import type { ShutterState } from "./HomeHero";
import styles from "./HomeScrollGears.module.css";

interface HomeScrollGearsProps {
  shutterState: ShutterState;
  dimmed?: boolean;
}

export function HomeScrollGears({ shutterState, dimmed = false }: HomeScrollGearsProps) {
  const clusterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cluster = clusterRef.current;
    if (!cluster) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    function updateScrollRotation() {
      frame = 0;
      if (!cluster) return;
      if (motionQuery.matches) {
        cluster.style.setProperty("--wheel-scroll-deg", "0deg");
        return;
      }
      const scrollY = Math.max(0, window.scrollY);
      cluster.style.setProperty("--wheel-scroll-deg", `${(scrollY * 0.22).toFixed(2)}deg`);
    }

    function handleScroll() {
      if (!frame) frame = requestAnimationFrame(updateScrollRotation);
    }

    updateScrollRotation();
    window.addEventListener("scroll", handleScroll, { passive: true });
    motionQuery.addEventListener("change", updateScrollRotation);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handleScroll);
      motionQuery.removeEventListener("change", updateScrollRotation);
    };
  }, []);

  return (
    <div
      ref={clusterRef}
      className={styles.gearsCluster}
      data-state={shutterState}
      data-dimmed={dimmed}
      aria-hidden="true"
    >
      <div className={styles.goldGear}>
        <Image
          src="/images/homepage/hero-gear-gold.png"
          alt=""
          width={1024}
          height={1024}
          priority
          className={styles.gearImage}
        />
      </div>

      <div className={styles.largeGear}>
        <Image
          src="/images/homepage/hero-gear-large.png"
          alt=""
          width={2160}
          height={2160}
          priority
          className={styles.gearImage}
        />
      </div>
    </div>
  );
}
