"use client";

import { useCallback, useEffect, useId, useRef, useState, type PointerEvent } from "react";
import styles from "./SpeakersPage.module.css";

const VIEW_W = 220;
const VIEW_H = 920;

function buildTiePath(bendMid: number, bendLow: number, bendTip: number) {
  // Top edge stays pinned under the navbar; lower blade bends along a smooth silk curve
  const topL = 42;
  const topR = 178;
  const midY = 390;
  const lowY = 768;
  const tipY = 916;

  const leftLowX = 14 + bendLow;
  const rightLowX = 206 + bendLow;
  const tipX = 110 + bendTip;

  return [
    `M ${topL},0`,
    `L ${topR},0`,
    `C ${182 + bendMid * 0.45},${midY * 0.55} ${194 + bendMid},${midY} ${rightLowX},${lowY}`,
    `Q ${(rightLowX + tipX) * 0.5 + bendTip * 0.12},${(lowY + tipY) * 0.5} ${tipX},${tipY}`,
    `Q ${(leftLowX + tipX) * 0.5 + bendTip * 0.12},${(lowY + tipY) * 0.5} ${leftLowX},${lowY}`,
    `C ${26 + bendMid},${midY} ${38 + bendMid * 0.45},${midY * 0.55} ${topL},0`,
    "Z",
  ].join(" ");
}

const REST_PATH = buildTiePath(0, 0, 0);

export function HangingTie() {
  const uid = useId().replace(/:/g, "");
  const clipId = `${uid}-clip`;
  const stripesId = `${uid}-stripes`;
  const weaveId = `${uid}-weave`;
  const shadeId = `${uid}-shade`;
  const verticalDepthId = `${uid}-vertical-depth`;
  const glazeGradId = `${uid}-glaze-grad`;

  const swingRef = useRef<HTMLDivElement | null>(null);
  const clipPathRef = useRef<SVGPathElement | null>(null);
  const strokePathRef = useRef<SVGPathElement | null>(null);
  const glazeRectRef = useRef<SVGRectElement | null>(null);

  const [hasGlazed, setHasGlazed] = useState(false);

  // Damped cloth-wave oscillator state (no re-renders per frame)
  const simRef = useRef({
    raf: 0,
    lastTime: 0,
    angle: 0,
    vel: 0,
    waveEnergy: 0,
    wavePhase: 0,
    lastPointerX: 0.5,
  });

  const applyFrame = useCallback((angle: number, bendMid: number, bendLow: number, bendTip: number, tiltY: number) => {
    const swing = swingRef.current;
    if (swing) {
      swing.style.transform = `rotateZ(${angle.toFixed(3)}deg) rotateY(${tiltY.toFixed(2)}deg)`;
    }
    const d = buildTiePath(bendMid, bendLow, bendTip);
    if (clipPathRef.current) clipPathRef.current.setAttribute("d", d);
    if (strokePathRef.current) strokePathRef.current.setAttribute("d", d);
  }, []);

  const startLoop = useCallback(() => {
    const sim = simRef.current;
    if (sim.raf) return;
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    sim.lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.032, Math.max(0.004, (now - sim.lastTime) / 1000));
      sim.lastTime = now;

      // Gentle pendulum restoring torque + soft air damping
      const stiffness = 14.5;
      const damping = 2.05;
      const accel = -stiffness * sim.angle - damping * sim.vel;
      sim.vel += accel * dt;
      sim.angle += sim.vel * dt;

      // Out-of-phase fabric wave energy gives the hanging silk an organic waver
      sim.wavePhase += dt * 4.9;
      sim.waveEnergy *= Math.exp(-1.55 * dt);

      const bendMid =
        Math.sin(sim.wavePhase) * sim.waveEnergy * 6.5 - sim.vel * 0.24;
      const bendLow =
        Math.sin(sim.wavePhase - 0.95) * sim.waveEnergy * 11.5 - sim.vel * 0.52;
      const bendTip =
        Math.sin(sim.wavePhase - 1.55) * sim.waveEnergy * 15.5 - sim.vel * 0.78;
      const tiltY =
        Math.cos(sim.wavePhase * 0.85) * sim.waveEnergy * 5.2 + sim.vel * 0.28;

      applyFrame(sim.angle, bendMid, bendLow, bendTip, tiltY);

      const settled =
        Math.abs(sim.angle) < 0.015 &&
        Math.abs(sim.vel) < 0.04 &&
        sim.waveEnergy < 0.02;

      if (settled) {
        sim.angle = 0;
        sim.vel = 0;
        sim.waveEnergy = 0;
        sim.raf = 0;
        applyFrame(0, 0, 0, 0, 0);
        return;
      }

      sim.raf = window.requestAnimationFrame(tick);
    };

    sim.raf = window.requestAnimationFrame(tick);
  }, [applyFrame]);

  const impulse = useCallback(
    (velKick: number, waveKick: number) => {
      if (typeof window === "undefined") return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const sim = simRef.current;
      sim.vel = Math.max(-18, Math.min(18, sim.vel + velKick));
      sim.waveEnergy = Math.min(1.6, Math.max(sim.waveEnergy, waveKick));
      startLoop();
    },
    [startLoop],
  );

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const dy = window.scrollY - lastY;
      lastY = window.scrollY;
      if (Math.abs(dy) < 1) return;
      const kick = Math.max(-6, Math.min(6, -dy * 0.14));
      impulse(kick, Math.min(1.05, Math.abs(dy) * 0.022));
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    const sim = simRef.current;
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (sim.raf) {
        window.cancelAnimationFrame(sim.raf);
        sim.raf = 0;
      }
    };
  }, [impulse]);

  const handlePointerEnter = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = rect.width ? (e.clientX - rect.left) / rect.width : 0.5;
    simRef.current.lastPointerX = px;

    // Gentle fabric brush-past waver on entry
    const dir = px < 0.5 ? 1 : -1;
    impulse(dir * 5.2, 1.15);

    // Subtle single silk glaze strictly on the first hover
    if (!hasGlazed) {
      setHasGlazed(true);
      glazeRectRef.current?.classList.add(styles.tieGlazeRun);
    }
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width) return;
    const px = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const dx = px - simRef.current.lastPointerX;
    simRef.current.lastPointerX = px;

    if (Math.abs(dx) > 0.004) {
      impulse(dx * 16, Math.min(1.25, 0.35 + Math.abs(dx) * 8));
    } else {
      impulse(0, 0.32);
    }
  };

  const handlePointerLeave = () => {
    // Let the tie softly settle with a small trailing waver
    impulse(0, Math.max(0.45, simRef.current.waveEnergy * 0.7));
  };

  return (
    <div
      className={styles.tieAnchor}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-hidden="true"
    >
      <div ref={swingRef} className={styles.tieSwing}>
        <svg
          className={styles.tieSvg}
          viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
          preserveAspectRatio="none"
          fill="none"
        >
          <defs>
            <clipPath id={clipId}>
              <path ref={clipPathRef} d={REST_PATH} />
            </clipPath>

            {/* Diagonal woven silk twill regimental stripes */}
            <pattern
              id={stripesId}
              width="160"
              height="160"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(-42)"
            >
              <rect width="160" height="160" fill="#5e1b22" />
              <rect x="0" y="0" width="160" height="3" fill="#461117" opacity="0.35" />
              <rect x="0" y="8" width="160" height="2" fill="#7c2830" opacity="0.22" />
              <rect x="0" y="16" width="160" height="3" fill="#461117" opacity="0.32" />
              <rect x="0" y="54" width="160" height="4" fill="#f2f3f7" />
              <rect x="0" y="58" width="160" height="28" fill="#171b2b" />
              <rect x="0" y="86" width="160" height="4" fill="#f2f3f7" />
            </pattern>

            {/* Micro silk weave texture */}
            <pattern
              id={weaveId}
              width="6"
              height="6"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(45)"
            >
              <line x1="0" y1="0" x2="0" y2="6" stroke="#000000" strokeOpacity="0.16" strokeWidth="1.2" />
              <line x1="3" y1="0" x2="3" y2="6" stroke="#ffffff" strokeOpacity="0.06" strokeWidth="1" />
            </pattern>

            {/* Cylindrical fabric fold shading */}
            <linearGradient id={shadeId} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#050304" stopOpacity="0.46" />
              <stop offset="22%" stopColor="#ffffff" stopOpacity="0.08" />
              <stop offset="52%" stopColor="#ffffff" stopOpacity="0.02" />
              <stop offset="82%" stopColor="#000000" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0.5" />
            </linearGradient>

            <linearGradient id={verticalDepthId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#000000" stopOpacity="0.36" />
              <stop offset="20%" stopColor="#000000" stopOpacity="0.04" />
              <stop offset="86%" stopColor="#000000" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0.28" />
            </linearGradient>

            {/* Soft satin glaze gradient for the first hover */}
            <linearGradient id={glazeGradId} x1="0" y1="0" x2="1" y2="0.45">
              <stop offset="0%" stopColor="#fff8f0" stopOpacity="0" />
              <stop offset="40%" stopColor="#fff8f0" stopOpacity="0.18" />
              <stop offset="50%" stopColor="#ffffff" stopOpacity="0.28" />
              <stop offset="60%" stopColor="#fff8f0" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#fff8f0" stopOpacity="0" />
            </linearGradient>
          </defs>

          <g clipPath={`url(#${clipId})`}>
            <rect width={VIEW_W} height={VIEW_H} fill={`url(#${stripesId})`} />
            <rect width={VIEW_W} height={VIEW_H} fill={`url(#${weaveId})`} />
            <rect width={VIEW_W} height={VIEW_H} fill={`url(#${shadeId})`} />
            <rect width={VIEW_W} height={VIEW_H} fill={`url(#${verticalDepthId})`} />
            <rect
              ref={glazeRectRef}
              x={-VIEW_W}
              y={-40}
              width={VIEW_W * 1.4}
              height={VIEW_H + 80}
              fill={`url(#${glazeGradId})`}
              className={styles.tieGlazeSvg}
            />
          </g>

          {/* Subtle stitched edge following the wavering silk silhouette */}
          <path
            ref={strokePathRef}
            d={REST_PATH}
            stroke="rgba(244, 245, 248, 0.52)"
            strokeWidth="2.1"
            fill="none"
          />
        </svg>
      </div>
    </div>
  );
}
