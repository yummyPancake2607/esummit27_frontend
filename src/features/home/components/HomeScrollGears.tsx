"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { ShutterState } from "./HomeHero";
import styles from "./HomeScrollGears.module.css";

interface HomeScrollGearsProps {
  shutterState: ShutterState;
  dimmed?: boolean;
}

interface WheelSpark {
  x: number;
  y: number;
  px: number;
  py: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  hot: boolean;
}

export function HomeScrollGears({ shutterState, dimmed = false }: HomeScrollGearsProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (shutterState !== "open" || dimmed) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = 500;
    const H = 500;
    canvas.width = W;
    canvas.height = H;

    const sparks: WheelSpark[] = [];
    let rafId = 0;
    let tickCount = 0;
    let isInView = false;

    const emitSparks = (count: number) => {
      // Contact zone where goldGear and largeGear teeth mesh
      const originX = W * 0.44;
      const originY = H * 0.45;
      for (let i = 0; i < count; i++) {
        const angle = -Math.PI * 0.76 + (Math.random() - 0.5) * 1.15;
        const speed = 3.8 + Math.random() * 8.2;
        const sx = originX + (Math.random() - 0.5) * 16;
        const sy = originY + (Math.random() - 0.5) * 16;
        sparks.push({
          x: sx,
          y: sy,
          px: sx,
          py: sy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.5,
          life: 0,
          maxLife: 16 + Math.random() * 24,
          size: 0.65 + Math.random() * 0.85,
          hot: Math.random() < 0.42,
        });
      }
    };

    const tick = () => {
      if (!isInView || motion.matches || document.hidden) { rafId = 0; return; }
      tickCount += 1;
      if (tickCount % 5 === 0) {
        emitSparks(Math.random() < 0.22 ? 6 : 2);
      }

      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.px = s.x;
        s.py = s.y;
        // Subtle air turbulence + realistic gravity falloff
        s.vx = s.vx * 0.972 + (Math.random() - 0.5) * 0.14;
        s.vy += 0.26;
        s.x += s.vx;
        s.y += s.vy;
        s.life += 1;

        const progress = s.life / s.maxLife;
        const alpha = Math.pow(Math.max(0, 1 - progress), 1.35);
        if (alpha <= 0.02) {
          sparks.splice(i, 1);
          continue;
        }

        const grad = ctx.createLinearGradient(s.px, s.py, s.x, s.y);
        if (s.hot && progress < 0.55) {
          grad.addColorStop(0, `rgba(255, 132, 34, ${alpha * 0.25})`);
          grad.addColorStop(0.65, `rgba(255, 214, 120, ${alpha * 0.85})`);
          grad.addColorStop(1, `rgba(255, 252, 232, ${alpha})`);
        } else {
          grad.addColorStop(0, `rgba(180, 48, 8, ${alpha * 0.15})`);
          grad.addColorStop(0.6, `rgba(255, 108, 28, ${alpha * 0.78})`);
          grad.addColorStop(1, `rgba(255, 198, 108, ${alpha})`);
        }

        ctx.shadowColor = `rgba(255, 122, 36, ${alpha * 0.75})`;
        ctx.shadowBlur = s.hot ? 7 : 4;
        ctx.strokeStyle = grad;
        ctx.lineWidth = s.size;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(s.px, s.py);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();
      }
      ctx.shadowBlur = 0;

      rafId = window.requestAnimationFrame(tick);
    };

    const sync = () => {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
      if (isInView && !motion.matches && !document.hidden) rafId = window.requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, W, H);
    };
    const observer = new IntersectionObserver(([entry]) => {
      isInView = Boolean(entry?.isIntersecting);
      sync();
    });
    observer.observe(canvas);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [shutterState, dimmed]);

  return (
    <div
      className={styles.gearsCluster}
      data-home-gears="true"
      data-state={shutterState}
      data-dimmed={dimmed}
      aria-hidden="true"
    >
      <div className={styles.goldGear}>
        <Image
          src="/images/homepage/toolbox/center-gear.png"
          alt=""
          width={736}
          height={736}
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

      <canvas ref={canvasRef} className={styles.gearSparksCanvas} aria-hidden="true" />
    </div>
  );
}
