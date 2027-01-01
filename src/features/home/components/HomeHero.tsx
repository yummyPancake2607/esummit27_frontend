"use client";

import { useEffect, useRef, type RefObject } from "react";
import { CountdownTimer } from "./CountdownTimer";
import Image from "next/image";
import { HomeScrollGears } from "./HomeScrollGears";
import styles from "./HomeHero.module.css";

export type ShutterState = "closed" | "opening" | "open";

interface HomeHeroProps {
  shutterState?: ShutterState;
  headingRef?: RefObject<HTMLHeadingElement | null>;
  dimmed?: boolean;
}

export function HomeHero({ shutterState = "open", headingRef, dimmed = false }: HomeHeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const emberCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (shutterState !== "open" || dimmed) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = emberCanvasRef.current;
    const hero = heroRef.current;
    if (!canvas || !hero) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = 760;
    const H = 340;
    canvas.width = W;
    canvas.height = H;

    interface Ember {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      life: number;
      maxLife: number;
      phase: number;
      hot: boolean;
    }

    const embers: Ember[] = [];
    let rafId = 0;
    let tick = 0;
    let isInView = true;

    const spawnEmber = () => {
      // Spawn sparse, tiny fire particles along the letter edges of the logo
      const bandY = H * (0.28 + Math.random() * 0.5);
      const bandX = W * (0.08 + Math.random() * 0.84);
      embers.push({
        x: bandX,
        y: bandY,
        vx: (Math.random() - 0.5) * 0.45,
        vy: -(0.45 + Math.random() * 0.95),
        size: 0.9 + Math.random() * 1.4,
        life: 0,
        maxLife: 48 + Math.random() * 44,
        phase: Math.random() * Math.PI * 2,
        hot: Math.random() < 0.42,
      });
    };

    const step = () => {
      if (!isInView) {
        rafId = 0;
        return;
      }

      tick += 1;
      if (tick % 4 === 0 && embers.length < 34) {
        spawnEmber();
      }

      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";

      for (let i = embers.length - 1; i >= 0; i--) {
        const e = embers[i];
        e.life += 1;
        const progress = e.life / e.maxLife;
        if (progress >= 1) {
          embers.splice(i, 1);
          continue;
        }

        e.x += e.vx + Math.sin(tick * 0.08 + e.phase) * 0.28;
        e.y += e.vy;

        const alpha = Math.sin(progress * Math.PI) * 0.85;
        ctx.shadowColor = e.hot
          ? `rgba(255, 212, 120, ${alpha})`
          : `rgba(255, 96, 24, ${alpha})`;
        ctx.shadowBlur = e.hot ? 7 : 5;
        ctx.fillStyle = e.hot
          ? `rgba(255, 242, 190, ${alpha})`
          : `rgba(255, 118, 32, ${alpha})`;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.size * (1 - progress * 0.45), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;

      rafId = window.requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isInView = Boolean(entry?.isIntersecting);
        if (isInView && !rafId) {
          rafId = window.requestAnimationFrame(step);
        } else if (!isInView && rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.05 },
    );

    observer.observe(hero);

    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [shutterState, dimmed]);

  return (
    <section
      ref={heroRef}
      className={styles.hero}
      data-forge-hero
      data-state={shutterState}
      aria-labelledby="home-heading"
      aria-hidden={shutterState !== "open"}
      inert={shutterState !== "open"}
    >
      <HomeScrollGears shutterState={shutterState} dimmed={dimmed} />
      <div id="hero-content" className={styles.heroMain}>
        <div className={styles.heroColumn}>
          <h1 id="home-heading" ref={headingRef} tabIndex={-1} className="sr-only">
            E-Summit 2027 — Ground Zero: The Garage
          </h1>

          <div className={styles.heroArtworkWrap}>
            <div className={styles.heroLogoOutlineGlow} aria-hidden="true" />
            <div className={styles.heroLogoOutlineSweep} aria-hidden="true">
              <span className={styles.heroOutlineBeam} />
            </div>
            <Image
              src="/images/homepage/hero-esummit-reference.png"
              alt="E-Summit 2027 — Ground Zero: The Garage"
              width={1895}
              height={800}
              className={styles.heroArtwork}
              priority
            />
            <div className={styles.heroLogoSheen} aria-hidden="true" />
            <canvas ref={emberCanvasRef} className={styles.heroEmberCanvas} aria-hidden="true" />
          </div>

          <CountdownTimer />
        </div>
      </div>
    </section>
  );
}
