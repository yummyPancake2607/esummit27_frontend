"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import styles from "./ForgeAtmosphere.module.css";

// Subtle scroll progress bar and ambient edge embers only.
export function ForgeAtmosphere() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const ctx = context;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const home = pathname === "/";
    let width = 0;
    let height = 0;
    let frame = 0;
    let previousTime = 0;
    let elapsed = 0;
    let scrollDirty = true;

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      canvas!.width = Math.round(width * dpr);
      canvas!.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      scrollDirty = true;
    }

    function scroll() {
      scrollDirty = true;
    }

    function draw(time: number) {
      frame = requestAnimationFrame(draw);
      if (time - previousTime < 32) return;
      const dt = Math.min((time - previousTime) / 1000, 0.05);
      previousTime = time;
      elapsed += dt;
      ctx.clearRect(0, 0, width, height);
      if (scrollDirty) {
        const range = document.documentElement.scrollHeight - height;
        progressRef.current?.style.setProperty("--read-progress", String(range > 0 ? Math.min(1, scrollY / range) : 0));
        scrollDirty = false;
      }
      if (document.body.dataset.homeShutter === "active") return;

      // Warm drifting embers stay strictly at the far screen edges.
      const count = width < 700 ? (home ? 7 : 3) : (home ? 16 : 6);
      for (let i = 0; i < count; i++) {
        const seed = ((i * 73 + 17) % 101) / 101;
        const edge = width < 700 ? 20 : width * 0.06;
        const px = i % 2 ? width - 10 - seed * edge : 10 + seed * edge;
        const py = height - ((elapsed * (9 + seed * 11) + seed * height * 5) % (height + 40));
        const alpha = 0.14 + (Math.sin(elapsed * 0.7 + i) + 1) * 0.11;
        ctx.fillStyle = `rgba(255,164,76,${alpha})`;
        ctx.shadowColor = "#ff7025";
        ctx.shadowBlur = 6;
        ctx.fillRect(px + Math.sin(elapsed * 0.4 + i) * 8, py, i % 4 === 0 ? 2 : 1, i % 4 === 0 ? 4 : 2);
      }
      ctx.shadowBlur = 0;
    }

    function sync() {
      cancelAnimationFrame(frame);
      frame = 0;
      ctx.clearRect(0, 0, width, height);
      if (!motion.matches && !document.hidden) {
        previousTime = performance.now();
        scrollDirty = true;
        frame = requestAnimationFrame(draw);
      }
    }

    resize();
    sync();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", scroll, { passive: true });
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", scroll);
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
    };
  }, [pathname]);

  return (
    <div className={styles.atmosphere} aria-hidden="true">
      <canvas ref={canvasRef} className={styles.canvas} />
      <div ref={progressRef} className={styles.progress} />
    </div>
  );
}
