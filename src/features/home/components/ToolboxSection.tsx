"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useScrollReveal } from "@/features/home/hooks/useScrollReveal";
import type { ShutterState } from "./HomeHero";
import styles from "./ToolboxSection.module.css";

type ToolboxId = "about" | "events" | "workshops" | "speakers";
type ClockPosition = "top" | "right" | "bottom" | "left";

interface ToolboxItem {
  id: ToolboxId;
  title: string;
  description: string;
  href: string;
  ctaLabel: string;
  side: "left" | "right";
  clockPosition: ClockPosition;
  scrollTargetId?: string;
  faceAsset: string;
  faceClassName: string;
}

interface ToolboxSectionProps {
  shutterState?: ShutterState;
  eventCount: number;
  onSpotlightChange?: (active: boolean) => void;
}

export function ToolboxSection({
  shutterState = "open",
  eventCount,
  onSpotlightChange,
}: ToolboxSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const gearCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [hoveredId, setHoveredId] = useState<ToolboxId | null>(null);
  const [openId, setOpenId] = useState<ToolboxId | null>(null);
  const burstFnRef = useRef<((count: number) => void) | null>(null);

  useScrollReveal(sectionRef);

  const items: ToolboxItem[] = [
    {
      id: "workshops",
      title: "WORKSHOPS",
      description: "Get to know about various workshops conducted in ESummit’27",
      href: "/events/workshops",
      ctaLabel: "ALL WORKSHOPS",
      side: "left",
      clockPosition: "top",
      faceAsset: "/images/homepage/toolbox/face-workshops.svg",
      faceClassName: styles.faceWorkshops,
    },
    {
      id: "events",
      title: "EVENTS",
      description: `Here are the ${eventCount} amazing Events in ESummit’27`,
      href: "/events",
      ctaLabel: "ALL EVENTS",
      side: "left",
      clockPosition: "left",
      faceAsset: "/images/homepage/toolbox/face-events.svg",
      faceClassName: styles.faceEvents,
    },
    {
      id: "speakers",
      title: "SPEAKERS",
      description: "Have a look at our Guest speakers for ESummit’27!",
      href: "/speakers",
      ctaLabel: "SPEAKERS",
      side: "right",
      clockPosition: "right",
      faceAsset: "/images/homepage/toolbox/face-speakers.svg",
      faceClassName: styles.faceSpeakers,
    },
    {
      id: "about",
      title: "ABOUT",
      description: "Discover the story, pillars, and numbers behind E-Summit ’27.",
      href: "/about",
      ctaLabel: "ABOUT",
      side: "right",
      clockPosition: "bottom",
      faceAsset: "/images/homepage/toolbox/face-about.svg",
      faceClassName: styles.faceAbout,
    },
  ];

  function scrollToPartners() {
    setHoveredId(null);
    setOpenId(null);
    const target = document.getElementById("industry-partners");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  useEffect(() => {
    if (!openId) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpenId(null);
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [openId]);

  const spotlightId = openId ?? hoveredId;

  useEffect(() => {
    onSpotlightChange?.(spotlightId !== null);
  }, [spotlightId, onSpotlightChange]);

  useEffect(() => {
    if (shutterState !== "open") return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const canvas = gearCanvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = 420;
    const H = 420;
    canvas.width = W;
    canvas.height = H;

    interface GearSpark {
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

    const sparks: GearSpark[] = [];
    let rafId = 0;
    let tickCount = 0;
    let isInView = false;

    const emitSparks = (count: number, boost = false) => {
      if (motion.matches || document.hidden) return;
      const cx = W * 0.5;
      const cy = H * 0.5;
      const radius = W * 0.31;
      for (let i = 0; i < count && sparks.length < 128; i++) {
        // Spray tangentially around the rotating gear rim teeth
        const rimAngle = Math.random() * Math.PI * 2;
        const tangentAngle = rimAngle - Math.PI * 0.5 + (Math.random() - 0.5) * 0.45;
        const sx = cx + Math.cos(rimAngle) * radius;
        const sy = cy + Math.sin(rimAngle) * radius;
        const speed = (boost ? 3.8 : 2.6) + Math.random() * 5.6;
        sparks.push({
          x: sx,
          y: sy,
          px: sx,
          py: sy,
          vx: Math.cos(tangentAngle) * speed,
          vy: Math.sin(tangentAngle) * speed - 0.35,
          life: 0,
          maxLife: 14 + Math.random() * 20,
          size: 0.65 + Math.random() * 0.8,
          hot: Math.random() < 0.45,
        });
      }
    };

    burstFnRef.current = (count: number) => emitSparks(count, true);

    const tick = () => {
      if (!isInView || motion.matches || document.hidden) {
        rafId = 0;
        return;
      }

      tickCount += 1;
      if (tickCount % 6 === 0) {
        emitSparks(Math.random() < 0.25 ? 4 : 2);
      }

      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.px = s.x;
        s.py = s.y;
        s.vx = s.vx * 0.968 + (Math.random() - 0.5) * 0.14;
        s.vy += 0.22;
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
          grad.addColorStop(0.65, `rgba(255, 218, 128, ${alpha * 0.88})`);
          grad.addColorStop(1, `rgba(255, 253, 236, ${alpha})`);
        } else {
          grad.addColorStop(0, `rgba(180, 48, 8, ${alpha * 0.15})`);
          grad.addColorStop(0.6, `rgba(255, 112, 28, ${alpha * 0.82})`);
          grad.addColorStop(1, `rgba(255, 202, 112, ${alpha})`);
        }

        ctx.shadowColor = `rgba(255, 122, 36, ${alpha * 0.78})`;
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
    const observer = new IntersectionObserver(
      ([entry]) => {
        isInView = Boolean(entry?.isIntersecting);
        sync();
      },
      { threshold: 0.05 },
    );

    observer.observe(section);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);

    return () => {
      burstFnRef.current = null;
      observer.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [shutterState]);

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      aria-labelledby="toolbox-heading"
      aria-hidden={shutterState !== "open"}
      inert={shutterState !== "open"}
      data-spotlight={spotlightId !== null}
    >
      <button
        type="button"
        className={styles.scrim}
        data-visible={openId !== null}
        aria-label="Close open toolbox"
        tabIndex={openId ? 0 : -1}
        onClick={() => setOpenId(null)}
      />

      <div className={styles.stage}>
        <header className={styles.header} data-reveal="">
          <h2 id="toolbox-heading" className={styles.heading}>
            EVERYTHING AT A GLANCE
          </h2>
        </header>

        <div className={styles.grid}>
          <div className={styles.conduitCross} aria-hidden="true">
            <span className={styles.conduitHorizontal} />
            <span className={styles.conduitVertical} />
          </div>

          <div
            className={styles.centerGearWrap}
            data-dimmed={openId !== null}
            data-hovered={openId ? undefined : (hoveredId ?? undefined)}
            aria-hidden="true"
          >
            <div className={styles.gearBloom} />
            <div className={styles.gearRingPulse} />
            <canvas ref={gearCanvasRef} className={styles.gearSparkCanvas} />
            <Image
              src="/images/homepage/toolbox/center-gear.png"
              alt=""
              width={736}
              height={736}
              className={styles.centerGearImg}
            />
          </div>

          {items.map((item, index) => {
            const activeClock = item.clockPosition;
            const isOpen = openId === item.id;
            const isHovered = hoveredId === item.id;
            const isFocused = !openId && isHovered;
            const isDimmed = spotlightId !== null && spotlightId !== item.id;
            const isMirrored = item.side === "right";
            const panelId = `toolbox-panel-${item.id}`;

            return (
              <div
                key={item.id}
                className={styles.card}
                data-clock={activeClock}
                data-reveal=""
                data-stagger={index % 2 === 1 ? "right" : "left"}
                data-focused={isFocused}
                data-dimmed={isDimmed}
                data-open={isOpen}
                onMouseEnter={() => {
                  if (!openId) {
                    setHoveredId(item.id);
                    burstFnRef.current?.(14);
                  }
                }}
                onMouseLeave={() => {
                  if (hoveredId === item.id) setHoveredId(null);
                }}
              >
                <div className={styles.hoverHalo} aria-hidden="true" />
                <div className={styles.toolkitOutlineGlow} aria-hidden="true" />
                <div className={styles.toolkitOutlineSweep} aria-hidden="true">
                  <span className={styles.outlineBeam} />
                </div>
                <div className={styles.toolkitInnerGlow} aria-hidden="true" />
                <div className={styles.toolkitSheen} aria-hidden="true" />

                <div className={styles.closedAssembly} aria-hidden="true">
                  <div
                    className={
                      isMirrored
                        ? `${styles.closedFinish} ${styles.mirrorHorizontal}`
                        : styles.closedFinish
                    }
                  >
                    <Image
                      src="/images/homepage/toolbox/toolbox-closed.png"
                      alt=""
                      width={1200}
                      height={675}
                      className={styles.fillCover}
                    />
                  </div>
                </div>

                <div className={styles.openAssembly}>
                  <div
                    className={
                      isMirrored
                        ? `${styles.backAssembly} ${styles.mirrorLayer}`
                        : styles.backAssembly
                    }
                    aria-hidden="true"
                  >
                    <div className={styles.interiorLayer}>
                      <Image
                        src="/images/homepage/toolbox/toolbox-interior-left.svg"
                        alt=""
                        width={570}
                        height={450}
                        unoptimized
                        className={styles.fillContain}
                      />
                    </div>

                    <div className={styles.lidClip}>
                      <div className={styles.lidArtwork}>
                        <Image
                          src="/images/homepage/toolbox/toolbox-closed.png"
                          alt=""
                          width={1200}
                          height={675}
                          className={styles.fillCover}
                        />
                      </div>
                    </div>
                  </div>

                  <div
                    id={panelId}
                    role="region"
                    aria-label={item.title}
                    className={styles.risingPanel}
                  >
                    <div className={styles.panelTopBar}>
                      <span className={styles.panelDivider} aria-hidden="true" />
                      <button
                        type="button"
                        className={styles.closeBtn}
                        aria-label={`Close ${item.title}`}
                        tabIndex={isOpen ? 0 : -1}
                        onClick={() => setOpenId(null)}
                      >
                        ×
                      </button>
                    </div>
                    <h2 className={styles.panelTitle}>{item.title}</h2>
                    <p className={styles.panelDescription}>{item.description}</p>
                    <div className={styles.panelActions}>
                      <Link
                        href={item.href}
                        className={styles.viewButton}
                        tabIndex={isOpen ? 0 : -1}
                      >
                        {item.ctaLabel}
                      </Link>
                    </div>
                  </div>

                  <div
                    className={
                      isMirrored
                        ? `${styles.frontAssembly} ${styles.mirrorLayer}`
                        : styles.frontAssembly
                    }
                    aria-hidden="true"
                  >
                    <div className={styles.baseClip}>
                      <div className={styles.baseArtwork}>
                        <Image
                          src="/images/homepage/toolbox/toolbox-closed.png"
                          alt=""
                          width={1200}
                          height={675}
                          className={styles.fillCover}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className={`${styles.faceLettering} ${item.faceClassName}`} aria-hidden="true">
                  <span className={styles.clockLabel}>
                    {item.id === "speakers" ? "SPEAKER SESSIONS" : item.title}
                  </span>
                </div>

                {item.scrollTargetId ? (
                  <button
                    type="button"
                    className={styles.triggerButton}
                    aria-label="Scroll to Industry Partners and Sponsors"
                    onFocus={() => {
                      if (!openId) setHoveredId(item.id);
                    }}
                    onBlur={() => {
                      if (hoveredId === item.id) setHoveredId(null);
                    }}
                    onClick={scrollToPartners}
                  />
                ) : (
                  <Link
                    href={item.href}
                    className={styles.triggerButton}
                    aria-label={`Go to ${item.title}`}
                    onFocus={() => {
                      if (!openId) setHoveredId(item.id);
                    }}
                    onBlur={() => {
                      if (hoveredId === item.id) setHoveredId(null);
                    }}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
