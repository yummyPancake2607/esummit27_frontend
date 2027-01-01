"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import styles from "./ForgeAtmosphere.module.css";

type Spark = { x: number; y: number; vx: number; vy: number; life: number; duration: number };

// One bounded, decorative layer: no extra DOM per particle or transforms on cards.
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
    const pointer = matchMedia("(hover: hover) and (pointer: fine)");
    const home = pathname === "/";
    const surfaceSelector = "[data-forge-surface], [data-forge-glaze='true']";
    const actionSelector = "a[href], button:not(:disabled), [role='button']";
    let width = 0;
    let height = 0;
    let frame = 0;
    let previousTime = 0;
    let elapsed = 0;
    let lastBurst = 0;
    let activeSurface: HTMLElement | null = null;
    let surfaceBox: DOMRect | null = null;
    let radius = 8;
    let x = -1000;
    let y = -1000;
    let light = 0;
    let scrollDirty = true;
    const sparks: Spark[] = [];

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      canvas!.width = Math.round(width * dpr);
      canvas!.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      scrollDirty = true;
      clearSurface();
    }

    function burst(bx: number, by: number, count: number) {
      if (motion.matches || document.hidden || performance.now() - lastBurst < 180) return;
      lastBurst = performance.now();
      for (let i = 0; i < count && sparks.length < 48; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 35 + Math.random() * 95;
        const duration = 0.35 + Math.random() * 0.45;
        sparks.push({ x: bx, y: by, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 40, life: duration, duration });
      }
    }

    function clearSurface() {
      activeSurface = null;
      surfaceBox = null;
    }

    function move(event: PointerEvent) {
      if (!pointer.matches || motion.matches || event.pointerType !== "mouse") return;
      x = event.clientX;
      y = event.clientY;
      const target = event.target instanceof Element ? event.target : null;
      const next = target?.closest<HTMLElement>(surfaceSelector) ?? null;
      if (next !== activeSurface) {
        activeSurface = next;
        surfaceBox = next?.getBoundingClientRect() ?? null;
        radius = next ? Math.min(parseFloat(getComputedStyle(next).borderTopLeftRadius) || 8, 28) : 8;
        // Rotated postcards already own their sheen; do not draw an axis-aligned box over them.
        const transform = next ? getComputedStyle(next).transform : "none";
        const matrix = new DOMMatrixReadOnly(transform === "none" ? undefined : transform);
        if (Math.abs(matrix.b) > 0.01 || Math.abs(matrix.c) > 0.01) surfaceBox = null;
        if (next && !next.closest("[inert]")) burst(x, y, 5);
      }
    }

    function activate(event: PointerEvent | FocusEvent) {
      if (!(event.target instanceof Element)) return;
      const target = event.target.closest<HTMLElement>(actionSelector);
      if (!target || target.closest("[inert]")) return;
      if (event instanceof PointerEvent) {
        burst(event.clientX, event.clientY, 12);
      } else if (target.matches(":focus-visible")) {
        const box = target.getBoundingClientRect();
        burst(box.right - 10, box.top + box.height / 2, 6);
      }
    }

    function scroll() {
      scrollDirty = true;
      clearSurface();
    }

    function draw(time: number) {
      frame = requestAnimationFrame(draw);
      // 30fps is plenty for atmospheric movement; cap time after background tabs.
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

      // Warm drifting embers stay at the edges, away from copy and photographs.
      const count = width < 700 ? (home ? 7 : 3) : (home ? 20 : 7);
      for (let i = 0; i < count; i++) {
        const seed = ((i * 73 + 17) % 101) / 101;
        const edge = width < 700 ? 22 : width * 0.075;
        const px = i % 2 ? width - 10 - seed * edge : 10 + seed * edge;
        const py = height - ((elapsed * (9 + seed * 11) + seed * height * 5) % (height + 40));
        const alpha = 0.15 + (Math.sin(elapsed * 0.7 + i) + 1) * 0.12;
        ctx.fillStyle = `rgba(255,164,76,${alpha})`;
        ctx.shadowColor = "#ff7025";
        ctx.shadowBlur = 6;
        ctx.fillRect(px + Math.sin(elapsed * 0.4 + i) * 8, py, i % 4 === 0 ? 2 : 1, i % 4 === 0 ? 4 : 2);
      }
      ctx.shadowBlur = 0;

      light += ((surfaceBox ? 1 : 0) - light) * 0.18;
      if (surfaceBox && activeSurface?.isConnected && !activeSurface.closest("[inert], [aria-hidden='true']")) {
        const box = activeSurface.getBoundingClientRect();
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(box.x + 1, box.y + 1, Math.max(0, box.width - 2), Math.max(0, box.height - 2), radius);
        ctx.clip();
        const glow = ctx.createRadialGradient(x, y, 0, x, y, 190);
        glow.addColorStop(0, `rgba(255,176,103,${0.09 * light})`);
        glow.addColorStop(1, "rgba(255,135,45,0)");
        ctx.fillStyle = glow;
        ctx.fillRect(box.x, box.y, box.width, box.height);
        const edge = ctx.createRadialGradient(x, y, 0, x, y, 220);
        edge.addColorStop(0, `rgba(255,207,146,${0.85 * light})`);
        edge.addColorStop(1, "rgba(255,125,30,0)");
        ctx.strokeStyle = edge;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const spark = sparks[i];
        spark.life -= dt;
        if (spark.life <= 0) { sparks.splice(i, 1); continue; }
        const oldX = spark.x;
        const oldY = spark.y;
        spark.x += spark.vx * dt;
        spark.y += spark.vy * dt;
        spark.vy += 85 * dt;
        ctx.strokeStyle = `rgba(255,${Math.round(140 + 90 * spark.life / spark.duration)},100,${spark.life / spark.duration})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(oldX, oldY);
        ctx.lineTo(spark.x, spark.y);
        ctx.stroke();
      }
    }

    function sync() {
      cancelAnimationFrame(frame);
      frame = 0;
      sparks.length = 0;
      clearSurface();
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
    window.addEventListener("blur", clearSurface);
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerdown", activate, { passive: true });
    document.addEventListener("focusin", activate);
    document.addEventListener("pointerleave", clearSurface);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    pointer.addEventListener("change", clearSurface);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("blur", clearSurface);
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerdown", activate);
      document.removeEventListener("focusin", activate);
      document.removeEventListener("pointerleave", clearSurface);
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
      pointer.removeEventListener("change", clearSurface);
    };
  }, [pathname]);

  return <div className={styles.atmosphere} aria-hidden="true">
    <canvas ref={canvasRef} className={styles.canvas} />
    <div ref={progressRef} className={styles.progress} />
  </div>;
}
