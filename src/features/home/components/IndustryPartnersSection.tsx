"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { ShutterState } from "./HomeHero";
import { SPONSOR_SLOTS, type SponsorSlot } from "@/features/sponsors/data/sponsorsData";
import styles from "./IndustryPartnersSection.module.css";

interface IndustryPartnersSectionProps {
  shutterState?: ShutterState;
}

const STATS = [
  { value: "2000+", label: "PARTICIPANTS" },
  { value: "2.15L+", label: "PRIZE POOL" },
  { value: "16+", label: "COMPETITIONS" },
  { value: "5L+", label: "DIGITAL IMPRESSIONS" },
] as const;

const SPONSORS: readonly SponsorSlot[] = SPONSOR_SLOTS.filter((slot) => slot.name && slot.logoUrl);

function normalizeAngle(deg: number): number {
  const mod = ((deg % 360) + 360) % 360;
  return mod > 180 ? mod - 360 : mod;
}

export function IndustryPartnersSection({ shutterState = "open" }: IndustryPartnersSectionProps) {
  const [wheelAngle, setWheelAngle] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const rafRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);
  const targetSnapRef = useRef<number | null>(null);

  const count = SPONSORS.length;
  const stepDeg = 360 / count;

  useEffect(() => {
    if (shutterState !== "open") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const tick = (now: number) => {
      if (!lastTimeRef.current) lastTimeRef.current = now;
      const dt = Math.min(0.05, (now - lastTimeRef.current) / 1000);
      lastTimeRef.current = now;

      setWheelAngle((prev) => {
        if (targetSnapRef.current !== null) {
          const diff = targetSnapRef.current - prev;
          if (Math.abs(diff) < 0.25) {
            const snapped = targetSnapRef.current;
            targetSnapRef.current = null;
            return snapped;
          }
          return prev + diff * Math.min(1, dt * 8);
        }
        if (isPaused) return prev;
        return prev + dt * 11;
      });

      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      lastTimeRef.current = 0;
    };
  }, [shutterState, isPaused]);

  const { activeIndex, positionedItems } = useMemo(() => {
    const items = SPONSORS.map((sponsor, idx) => {
      // 180deg places the focal partner on the left (9 o'clock) arc of the right-anchored half-wheel.
      const rawAngle = 180 + idx * stepDeg - wheelAngle;
      const deltaFromFocus = normalizeAngle(rawAngle - 180);
      const absDelta = Math.abs(deltaFromFocus);
      // Spread visible cards wider along the left arc so 7 cards (1 focal + 3 above + 3 below)
      // orbit cleanly without overlapping each other or the half-wheel.
      const visualAngle = 180 + deltaFromFocus * 1.28;
      const rad = (visualAngle * Math.PI) / 180;
      const visible = absDelta <= 72;
      const focusWeight = Math.pow(Math.max(0, 1 - absDelta / 24), 2);

      return {
        sponsor,
        idx,
        rad,
        absDelta,
        deltaFromFocus,
        visible,
        focusWeight,
      };
    });

    const bestIdx = items.reduce(
      (best, item) => (item.absDelta < items[best].absDelta ? item.idx : best),
      0,
    );

    return { activeIndex: bestIdx, positionedItems: items };
  }, [stepDeg, wheelAngle]);

  const activeSponsor = SPONSORS[activeIndex] ?? SPONSORS[0];

  function focusSponsor(idx: number) {
    const desiredBase = idx * stepDeg;
    const currentCycles = Math.round((wheelAngle - desiredBase) / 360);
    targetSnapRef.current = desiredBase + currentCycles * 360;
  }

  return (
    <section
      id="industry-partners"
      className={styles.section}
      aria-labelledby="industry-partners-heading"
      aria-hidden={shutterState !== "open"}
      inert={shutterState !== "open"}
    >
      <div className={styles.inner}>
        <div className={styles.leftColumn} data-forge-reveal="" data-forge-dir="left">
          <header className={styles.header}>
            <h2 id="industry-partners-heading" className={styles.heading}>
              <span>INDUSTRY</span>
              <span>PARTNERS</span>
            </h2>
            <p className={styles.subtitle}>
              Our longstanding history of E-Summit is backed by our industry partners.
            </p>
          </header>

          <div
            className={styles.statsBar}
            data-forge-reveal=""
            data-forge-dir="up"
            data-forge-glaze="true"
            role="list"
            aria-label="E-Summit highlights"
          >
            {STATS.map((stat) => (
              <div key={stat.label} className={styles.statItem} role="listitem">
                <strong className={styles.statValue}>{stat.value}</strong>
                <span className={styles.statLabel}>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div
          className={styles.wheelViewport}
          data-forge-reveal=""
          data-forge-dir="right"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          aria-label="Rotating film reel of industry partners"
        >
          <div className={styles.activeNameWrap} aria-live="polite">
            <Link href="/sponsors" className={styles.activePartnerLink} key={activeSponsor.id}>
              <span
                className={styles.activePartnerName}
                data-spark-text={activeSponsor.name}
              >
                {activeSponsor.name}
              </span>
              <span className={styles.activePartnerRule} aria-hidden="true" />
            </Link>
          </div>

          <div className={styles.halfWheelCore}>
            <div
              className={styles.mechanicalWheel}
              style={{ transform: `rotate(${(-wheelAngle).toFixed(2)}deg)` }}
              aria-hidden="true"
            >
              <Image
                src="/images/homepage/toolbox/center-gear.png"
                alt=""
                width={736}
                height={736}
                className={styles.wheelGearImg}
              />
            </div>

            {positionedItems.map(({ sponsor, idx, rad, deltaFromFocus, focusWeight, visible }) => {
              if (!visible) return null;
              const isActive = idx === activeIndex;
              const xPct = Math.cos(rad) * 44;
              const yPct = Math.sin(rad) * 44;
              const scale = 0.5 + focusWeight * 0.5;
              const opacity = 0.45 + focusWeight * 0.55;
              const tilt = isActive ? 0 : deltaFromFocus * 0.62;

              return (
                <button
                  key={sponsor.id}
                  type="button"
                  onClick={() => focusSponsor(idx)}
                  className={`${styles.reelFrame} ${isActive ? styles.reelFrameActive : ""}`}
                  style={{
                    left: `${(50 + xPct).toFixed(4)}%`,
                    top: `${(50 + yPct).toFixed(4)}%`,
                    transform: `translate(-50%, -50%) scale(${scale.toFixed(3)}) rotate(${tilt.toFixed(1)}deg)`,
                    opacity: opacity.toFixed(3),
                    zIndex: Math.round(10 + focusWeight * 20),
                  }}
                  aria-label={`Highlight ${sponsor.name}`}
                >
                  <div className={styles.logoPlate}>
                    {sponsor.logoUrl && (
                      <Image
                        src={sponsor.logoUrl}
                        alt={sponsor.name ?? "Sponsor"}
                        fill
                        sizes="150px"
                        className={styles.sponsorLogo}
                      />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
