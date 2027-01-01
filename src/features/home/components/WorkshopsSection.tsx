"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type TouchEvent } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { workshops, workshopPath } from "@/features/events/data/workshops";
import { OrganizerLogo } from "@/features/events/components/OrganizerLogo";
import { useScrollReveal } from "@/features/home/hooks/useScrollReveal";
import type { ShutterState } from "./HomeHero";
import styles from "./WorkshopsSection.module.css";

const AUTO_SLIDE_MS = 2000;
const SWIPE_THRESHOLD_PX = 35;

export function WorkshopsSection({ shutterState = "open" }: { shutterState?: ShutterState }) {
  const sectionRef = useRef<HTMLElement>(null);
  const touchStartX = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isInteracting, setIsInteracting] = useState(false);

  useScrollReveal(sectionRef);

  const total = workshops.length;

  const go = useCallback(
    (delta: 1 | -1) => {
      if (total <= 1) return;
      setActiveIndex((prev) => (prev + delta + total) % total);
    },
    [total],
  );

  useEffect(() => {
    if (shutterState !== "open" || isInteracting || total <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, AUTO_SLIDE_MS);

    return () => window.clearInterval(timer);
  }, [shutterState, isInteracting, total]);

  useEffect(() => {
    if (shutterState !== "open") return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const target = e.target as HTMLElement | null;
      if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const inView = rect.top < window.innerHeight && rect.bottom > 0;
      if (!inView && !el.contains(document.activeElement)) return;

      e.preventDefault();
      go(e.key === "ArrowRight" ? 1 : -1);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [shutterState, go]);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    setIsInteracting(true);
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    const startX = touchStartX.current;
    touchStartX.current = null;
    setIsInteracting(false);
    if (startX === null) return;
    const endX = e.changedTouches[0]?.clientX;
    if (typeof endX !== "number") return;
    const deltaX = endX - startX;
    if (Math.abs(deltaX) < SWIPE_THRESHOLD_PX) return;
    go(deltaX < 0 ? 1 : -1);
  };

  return (
    <section
      ref={sectionRef}
      id="workshops"
      className={styles.section}
      aria-labelledby="workshops-heading"
      aria-hidden={shutterState !== "open"}
      inert={shutterState !== "open"}
    >
      <header className={styles.header} data-reveal="">
        <div>
          <span className={styles.eyebrow}>THE HANDS-ON SERIES</span>
          <h2 id="workshops-heading" className={styles.heading}>WORKSHOPS</h2>
        </div>

        <div className={styles.navButtons}>
          <button
            type="button"
            className={styles.navBtn}
            onClick={() => go(-1)}
            aria-label="Previous workshop"
          >
            <ChevronLeft size={19} aria-hidden="true" />
          </button>
          <button
            type="button"
            className={styles.navBtn}
            onClick={() => go(1)}
            aria-label="Next workshop"
          >
            <ChevronRight size={19} aria-hidden="true" />
          </button>
        </div>
      </header>

      <div
        className={styles.viewport}
        data-forge-reveal=""
        data-forge-dir="up"
        role="region"
        aria-label="Workshop showcase"
        tabIndex={0}
        onMouseEnter={() => setIsInteracting(true)}
        onMouseLeave={() => setIsInteracting(false)}
        onFocusCapture={() => setIsInteracting(true)}
        onBlurCapture={() => setIsInteracting(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className={styles.track}
          style={{
            display: "flex",
            flexDirection: "row",
            flexWrap: "nowrap",
            transform: `translate3d(-${activeIndex * 100}%, 0, 0)`,
          }}
        >
          {workshops.map((workshop, idx) => {
            const hosts =
              workshop.hosts ??
              (workshop.speakerImage && workshop.speakerName
                ? [
                    {
                      name: workshop.speakerName,
                      role: workshop.speakerRole ?? "Workshop host",
                      image: workshop.speakerImage,
                    },
                  ]
                : []);
            const isMultiHost = hosts.length > 1;

            return (
              <div
                key={workshop.slug}
                className={styles.slide}
                style={{ flex: "0 0 100%", width: "100%", minWidth: 0 }}
                aria-hidden={idx !== activeIndex}
              >
                <article className={styles.card} data-forge-glaze="true">
                  <div className={styles.cardLeft}>
                    <div className={styles.cardLeftTop}>
                      <h3>{workshop.shortTitle}</h3>
                      <div className={styles.cardLogoRow}>
                        <OrganizerLogo slug={workshop.slug} />
                        <p className={styles.cardEssence}>{workshop.summary}</p>
                      </div>
                    </div>

                    <Link
                      href={workshopPath(workshop.slug)}
                      tabIndex={idx === activeIndex ? 0 : -1}
                      aria-label={`Explore ${workshop.shortTitle}`}
                    >
                      Explore <ArrowUpRight size={19} aria-hidden="true" />
                    </Link>
                  </div>

                  {hosts.length > 0 ? (
                    <div className={styles.cardHosts} data-multi={isMultiHost ? "true" : undefined}>
                      {hosts.map((host) => (
                        <div key={host.name} className={styles.hostCard}>
                          <div className={styles.hostPhoto} data-photo-glaze="true">
                            <Image
                              src={host.image}
                              alt={host.name}
                              fill
                              sizes="(max-width: 600px) 140px, 200px"
                            />
                          </div>
                          <strong>{host.name}</strong>
                          <span>{host.role}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className={styles.cardSpecsBox} aria-label="Workshop highlights">
                      <span className={styles.specsBadge}>POWERED BY ARC LABS</span>
                      <ul className={styles.specsList}>
                        <li><strong>Date</strong><span>{workshop.date}</span></li>
                        <li><strong>Team</strong><span>{workshop.teamSize ?? "5 students / kit"}</span></li>
                        <li><strong>Build</strong><span>3 Mini + 2 Major Projects</span></li>
                      </ul>
                    </div>
                  )}
                </article>
              </div>
            );
          })}
        </div>
      </div>

      <div className={styles.dotsRow} role="tablist" aria-label="Workshop slides">
        {workshops.map((workshop, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={workshop.slug}
              type="button"
              role="tab"
              aria-selected={active}
              aria-label={`Show ${workshop.shortTitle}`}
              onClick={() => setActiveIndex(idx)}
              className={`${styles.slideDot} ${active ? styles.slideDotActive : ""}`}
            />
          );
        })}
      </div>
    </section>
  );
}
