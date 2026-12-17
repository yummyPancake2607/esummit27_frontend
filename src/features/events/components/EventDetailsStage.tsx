"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, type ReactNode } from "react";
import { useShutterAudio } from "@/features/events/hooks/useYardSound";
import styles from "./EventDetails.module.css";

interface EventDetailsStageProps {
  asset: string;
  children: ReactNode;
}

const SPARKS = [
  { left: "8%", delay: "0s", duration: "6.4s", drift: "18px", size: "3px" },
  { left: "16%", delay: "1.9s", duration: "7.2s", drift: "-14px", size: "2px" },
  { left: "26%", delay: "3.1s", duration: "5.8s", drift: "22px", size: "3px" },
  { left: "38%", delay: "0.7s", duration: "8.1s", drift: "-20px", size: "2px" },
  { left: "52%", delay: "2.4s", duration: "6.9s", drift: "15px", size: "2.5px" },
  { left: "64%", delay: "4.2s", duration: "7.5s", drift: "-16px", size: "3px" },
  { left: "75%", delay: "1.2s", duration: "6.1s", drift: "19px", size: "2px" },
  { left: "86%", delay: "2.9s", duration: "7.8s", drift: "-22px", size: "3px" },
  { left: "92%", delay: "0.4s", duration: "6.6s", drift: "-12px", size: "2px" },
];

export function EventDetailsStage({ asset, children }: EventDetailsStageProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLElement | null>(null);
  useShutterAudio(true);

  useEffect(() => {
    const stageEl = stageRef.current;
    const containerEl = containerRef.current;
    if (!stageEl || !containerEl) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(pointer: fine)");
    if (reducedMotion.matches || !finePointer.matches) return;

    let rafId = 0;
    let latestX = window.innerWidth * 0.5;
    let latestY = window.innerHeight * 0.45;

    const applyPointer = () => {
      rafId = 0;
      const vw = window.innerWidth || 1;
      const vh = window.innerHeight || 1;
      stageEl.style.setProperty("--spot-x", `${((latestX / vw) * 100).toFixed(2)}%`);
      stageEl.style.setProperty("--spot-y", `${((latestY / vh) * 100).toFixed(2)}%`);

      const nx = (latestX / vw - 0.5) * 2;
      const ny = (latestY / vh - 0.5) * 2;
      containerEl.style.setProperty("--px", nx.toFixed(3));
      containerEl.style.setProperty("--py", ny.toFixed(3));

      const rect = containerEl.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const lx = ((latestX - rect.left) / rect.width) * 100;
        const ly = ((latestY - rect.top) / rect.height) * 100;
        containerEl.style.setProperty("--local-x", `${lx.toFixed(1)}%`);
        containerEl.style.setProperty("--local-y", `${ly.toFixed(1)}%`);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      latestX = e.clientX;
      latestY = e.clientY;
      if (!rafId) rafId = window.requestAnimationFrame(applyPointer);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div ref={stageRef} className={styles.stageRoot}>
      {/* Layered Industrial Garage Environment */}
      <div className={styles.garageBackdrop} aria-hidden="true">
        <div className={styles.steelPlates} />
        <div className={styles.hazardEdgeTop} />
        <div className={styles.hazardEdgeBottom} />
        <div className={styles.lightBeamAmber} />
        <div className={styles.lightBeamSteel} />

        {/* Faint counter-rotating industrial gears */}
        <svg className={styles.gearTopRight} viewBox="0 0 120 120" fill="none">
          <path
            d="M52 8h16l3 11a38 38 0 0 1 11 5l9-7 11 11-7 9a38 38 0 0 1 5 11l11 3v16l-11 3a38 38 0 0 1-5 11l7 9-11 11-9-7a38 38 0 0 1-11 5l-3 11H52l-3-11a38 38 0 0 1-11-5l-9 7-11-11 7-9a38 38 0 0 1-5-11L9 68V52l11-3a38 38 0 0 1 5-11l-7-9 11-11 9 7a38 38 0 0 1 11-5l3-11Zm8 32a20 20 0 1 0 0 40 20 20 0 0 0 0-40Z"
            stroke="currentColor"
            strokeWidth="2.5"
          />
          <circle cx="60" cy="60" r="10" stroke="currentColor" strokeWidth="2" />
        </svg>

        <svg className={styles.gearBottomLeft} viewBox="0 0 120 120" fill="none">
          <path
            d="M52 8h16l3 11a38 38 0 0 1 11 5l9-7 11 11-7 9a38 38 0 0 1 5 11l11 3v16l-11 3a38 38 0 0 1-5 11l7 9-11 11-9-7a38 38 0 0 1-11 5l-3 11H52l-3-11a38 38 0 0 1-11-5l-9 7-11-11 7-9a38 38 0 0 1-5-11L9 68V52l11-3a38 38 0 0 1 5-11l-7-9 11-11 9 7a38 38 0 0 1 11-5l3-11Zm8 32a20 20 0 1 0 0 40 20 20 0 0 0 0-40Z"
            stroke="currentColor"
            strokeWidth="2.5"
          />
          <circle cx="60" cy="60" r="10" stroke="currentColor" strokeWidth="2" />
        </svg>

        {/* Rising welding sparks / dust motes */}
        <div className={styles.sparksField}>
          {SPARKS.map((spark, index) => (
            <span
              key={index}
              className={styles.spark}
              style={
                {
                  left: spark.left,
                  width: spark.size,
                  height: spark.size,
                  animationDelay: spark.delay,
                  animationDuration: spark.duration,
                  "--drift": spark.drift,
                } as React.CSSProperties
              }
            />
          ))}
        </div>

        {/* Cursor-tracked ambient spotlight */}
        <div className={styles.cursorSpotlight} />
      </div>

      <div className={styles.inner}>
        <Link className={styles.back} href="/events">
          <span aria-hidden="true">←</span>
          <span>Back to events</span>
        </Link>

        <section ref={containerRef} className={styles.container} aria-labelledby="event-title">
          <Image
            className={styles.art}
            src={asset}
            alt=""
            fill
            sizes="(min-width: 1100px) 86vw, 100vw"
            priority
          />
          <div className={styles.containerSpotlight} aria-hidden="true" />
          <div className={styles.ambientSweep} aria-hidden="true" />
          <div className={styles.cornerRivets} aria-hidden="true">
            <span className={styles.rivetTL} />
            <span className={styles.rivetTR} />
            <span className={styles.rivetBL} />
            <span className={styles.rivetBR} />
          </div>

          <div className={styles.bayDoorClip}>
            <div className={styles.hydraulicShutter} aria-hidden="true">
              <div className={styles.shutterSlats} />
              <div className={styles.shutterBar} />
            </div>
            {children}
          </div>
        </section>
      </div>
    </div>
  );
}
