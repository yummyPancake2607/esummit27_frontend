"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { ShutterState } from "./HomeHero";
import styles from "./ToolboxSection.module.css";

type ToolboxId = "about" | "events" | "workshops" | "speakers";

interface ToolboxItem {
  id: ToolboxId;
  title: string;
  description: string;
  href: string;
  side: "left" | "right";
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
  const [hoveredId, setHoveredId] = useState<ToolboxId | null>(null);
  const [openId, setOpenId] = useState<ToolboxId | null>(null);

  const items: ToolboxItem[] = [
    {
      id: "about",
      title: "ABOUT ESUMMIT",
      description: "Get to know more about ESummit!",
      href: "/about",
      side: "left",
      faceAsset: "/images/homepage/toolbox/face-about.svg",
      faceClassName: styles.faceAbout,
    },
    {
      id: "events",
      title: "EVENTS",
      description: `Here are the ${eventCount} amazing Events in ESummit’27`,
      href: "/events",
      side: "right",
      faceAsset: "/images/homepage/toolbox/face-events.svg",
      faceClassName: styles.faceEvents,
    },
    {
      id: "workshops",
      title: "WORKSHOPS",
      description: "Get to know about various workshops conducted in ESummit’27",
      href: "/events/workshops",
      side: "left",
      faceAsset: "/images/homepage/toolbox/face-workshops.svg",
      faceClassName: styles.faceWorkshops,
    },
    {
      id: "speakers",
      title: "SPEAKERS",
      description: "Have a look at our Guest speakers for ESummit’27!",
      href: "/speakers",
      side: "right",
      faceAsset: "/images/homepage/toolbox/face-speakers.svg",
      faceClassName: styles.faceSpeakers,
    },
  ];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    function updateScrollMotion() {
      frame = 0;
      if (!section) return;
      if (motionQuery.matches) {
        section.style.setProperty("--toolbox-bg-y", "0px");
        return;
      }
      const scrollY = Math.max(0, window.scrollY);
      section.style.setProperty("--toolbox-bg-y", `${Math.min(scrollY * 0.08, 90).toFixed(2)}px`);
    }

    function handleScroll() {
      if (!frame) frame = requestAnimationFrame(updateScrollMotion);
    }

    updateScrollMotion();
    window.addEventListener("scroll", handleScroll, { passive: true });
    motionQuery.addEventListener("change", updateScrollMotion);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handleScroll);
      motionQuery.removeEventListener("change", updateScrollMotion);
    };
  }, []);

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

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      aria-label="Explore E-Summit sections"
      aria-hidden={shutterState !== "open"}
      inert={shutterState !== "open"}
      data-spotlight={spotlightId !== null}
    >
      <div className={styles.diamondBackdrop} aria-hidden="true" />
      <div className={styles.topBlend} aria-hidden="true" />

      <button
        type="button"
        className={styles.scrim}
        data-visible={openId !== null}
        aria-label="Close open toolbox"
        tabIndex={openId ? 0 : -1}
        onClick={() => setOpenId(null)}
      />

      <div className={styles.stage}>
        <div className={styles.grid}>
          <div
            className={styles.centerGearWrap}
            data-dimmed={openId !== null}
            data-hovered={openId ? undefined : (hoveredId ?? undefined)}
            aria-hidden="true"
          >
            <div className={styles.gearBloom} />
            <Image
              src="/images/homepage/toolbox/center-gear.png"
              alt=""
              width={736}
              height={736}
              className={styles.centerGearImg}
            />
          </div>

          {items.map((item) => {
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
                data-focused={isFocused}
                data-dimmed={isDimmed}
                data-open={isOpen}
                onMouseEnter={() => {
                  if (!openId) setHoveredId(item.id);
                }}
                onMouseLeave={() => {
                  if (hoveredId === item.id) setHoveredId(null);
                }}
              >
                <div className={styles.hoverHalo} aria-hidden="true" />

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
                    className={isMirrored ? styles.mirrorLayer : undefined}
                    style={!isMirrored ? { position: "absolute", inset: 0, pointerEvents: "none" } : undefined}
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
                    <Link
                      href={item.href}
                      className={styles.viewButton}
                      tabIndex={isOpen ? 0 : -1}
                    >
                      VIEW
                    </Link>
                  </div>
                </div>

                <div className={`${styles.faceLettering} ${item.faceClassName}`} aria-hidden="true">
                  <Image
                    src={item.faceAsset}
                    alt=""
                    width={405}
                    height={220}
                    unoptimized
                    className={styles.fillContain}
                  />
                </div>

                <button
                  type="button"
                  className={styles.triggerButton}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  aria-label={`Open ${item.title} toolbox`}
                  onFocus={() => {
                    if (!openId) setHoveredId(item.id);
                  }}
                  onBlur={() => {
                    if (hoveredId === item.id) setHoveredId(null);
                  }}
                  onClick={() => {
                    setHoveredId(null);
                    setOpenId(item.id);
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
