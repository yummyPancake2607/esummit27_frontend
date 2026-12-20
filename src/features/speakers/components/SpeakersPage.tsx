"use client";

import { Roboto_Slab } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type FocusEvent } from "react";
import type { Speaker } from "../data/speakers";
import { HangingTie } from "./HangingTie";
import type { ShutterState } from "@/features/home/components/HomeHero";
import styles from "./SpeakersPage.module.css";

const robotoSlab = Roboto_Slab({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

const FLOW_INTERVAL_MS = 2000;

function formatIndex(index: number) {
  return String(index + 1).padStart(2, "0");
}

function formatTotal(total: number) {
  return String(total).padStart(2, "0");
}

function getShortName(fullName: string) {
  return fullName.replace(/^(Mr\.|Ms\.|Mrs\.|Dr\.|Prof\.)\s+/i, "");
}

export default function SpeakersPage({
  speakers,
  home = false,
  shutterState = "open",
}: {
  speakers: Speaker[];
  home?: boolean;
  shutterState?: ShutterState;
}) {
  const [flowIndex, setFlowIndex] = useState(0);
  const [isHoveringCard, setIsHoveringCard] = useState(false);
  const [isFocusWithinStage, setIsFocusWithinStage] = useState(false);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [showAbout, setShowAbout] = useState(false);

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const total = speakers.length;
  const currentSpeaker = speakers[flowIndex] ?? speakers[0];

  const selectedIndex = selectedSlug
    ? speakers.findIndex((speaker) => speaker.slug === selectedSlug)
    : -1;
  const activeSpeaker = selectedIndex >= 0 ? speakers[selectedIndex] : null;

  const isFlowActive =
    shutterState === "open" &&
    !activeSpeaker &&
    !isHoveringCard &&
    !isFocusWithinStage &&
    total > 1;

  useEffect(() => {
    if (!isFlowActive) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setTimeout(() => {
      setFlowIndex((prev) => (prev + 1) % total);
    }, FLOW_INTERVAL_MS);

    return () => window.clearTimeout(timer);
  }, [isFlowActive, flowIndex, total]);

  const openSpotlight = useCallback((slug: string) => {
    lastTriggerRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setSelectedSlug(slug);
    setShowAbout(false);
  }, []);

  const closeSpotlight = useCallback(() => {
    setSelectedSlug(null);
    setShowAbout(false);
    const trigger = lastTriggerRef.current;
    lastTriggerRef.current = null;
    if (trigger) {
      window.requestAnimationFrame(() => trigger.focus());
    }
  }, []);

  const navigateSpotlight = useCallback(
    (delta: number) => {
      if (selectedIndex < 0 || total === 0) return;
      const nextIndex = (selectedIndex + delta + total) % total;
      setSelectedSlug(speakers[nextIndex].slug);
      setFlowIndex(nextIndex);
      setShowAbout(false);
    },
    [selectedIndex, speakers, total],
  );

  useEffect(() => {
    if (!activeSpeaker) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeSpotlight();
      } else if (event.key === "ArrowRight") {
        navigateSpotlight(1);
      } else if (event.key === "ArrowLeft") {
        navigateSpotlight(-1);
      } else if (event.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
          ),
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeSpeaker, closeSpotlight, navigateSpotlight]);

  const handleStageBlur = useCallback((event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setIsFocusWithinStage(false);
    }
  }, []);

  const activeCardVars = currentSpeaker
    ? ({
        "--card-tilt": `${currentSpeaker.tilt}deg`,
        "--tape-left": currentSpeaker.tapeOffset,
        "--tape-tilt": `${currentSpeaker.tapeTilt}deg`,
      } as CSSProperties)
    : undefined;

  return (
    <section
      className={`${home ? styles.homeShowcase : styles.page} ${robotoSlab.className}`}
      aria-labelledby="speakers-legacy-heading"
      aria-hidden={shutterState !== "open"}
      inert={shutterState !== "open"}
    >
      {!home && (
        <>
          <div
            className={styles.pageDiamondBackdrop}
            data-spotlight={Boolean(activeSpeaker)}
            aria-hidden="true"
          />
          <div className={styles.backdropVignette} aria-hidden="true" />
          <HangingTie />
        </>
      )}

      {home && (
        <div className={styles.archiveRail} aria-hidden="true">
          <span className={styles.archiveTag}>GUEST ARCHIVE / {String(total).padStart(2, "0")}</span>
        </div>
      )}

      <div className={`${styles.flowShell} ${activeSpeaker ? styles.contentDimmed : ""}`}>
        <div className={styles.flowCopy}>
          <h2 id="speakers-legacy-heading" className={styles.legacyTitle}>
            <span>OUR</span>
            <span>LEGACY</span>
          </h2>
          <Link href="/speakers" className={styles.showAllLink}>
            Show all {total} speakers
          </Link>
        </div>

        {currentSpeaker && (
          <div
            className={styles.flowStage}
            onFocus={() => setIsFocusWithinStage(true)}
            onBlur={handleStageBlur}
          >
            <div
              className={styles.flowCardSlot}
              onMouseEnter={() => setIsHoveringCard(true)}
              onMouseLeave={() => setIsHoveringCard(false)}
            >
              <button
                key={currentSpeaker.slug}
                type="button"
                onClick={() => openSpotlight(currentSpeaker.slug)}
                className={`${styles.postcardWrap} ${styles.flowPostcardWrap}`}
                style={activeCardVars}
                aria-haspopup="dialog"
                aria-label={`Highlight postcard for ${currentSpeaker.name}`}
              >
                <span className={styles.postcardShadow} aria-hidden="true" />
                <span className={styles.postcardTape} aria-hidden="true" />

                <div className={styles.postcard}>
                  <div className={styles.postcardMeta}>
                    <span className={styles.stampIndex}>NO. {formatIndex(flowIndex)}</span>
                    <span className={styles.stampTag}>{currentSpeaker.tag}</span>
                  </div>

                  <div className={styles.photoFrame}>
                    <Image
                      src={currentSpeaker.image}
                      alt={currentSpeaker.name}
                      fill
                      sizes="(max-width: 640px) 84vw, 380px"
                      className={styles.portrait}
                      priority
                    />
                  </div>

                  <div className={styles.postcardDivider} aria-hidden="true" />

                  <div className={styles.postcardBody}>
                    <span className={styles.speakerName}>{currentSpeaker.name}</span>
                    <p className={styles.speakerRole}>{currentSpeaker.role}</p>
                    <p className={styles.speakerCompany}>{currentSpeaker.company}</p>
                  </div>
                </div>
              </button>
            </div>

            <div className={styles.dotRail} role="group" aria-label="Choose speaker">
              {speakers.map((speaker, idx) => {
                const active = idx === flowIndex;
                return (
                  <button
                    key={speaker.slug}
                    type="button"
                    aria-pressed={active}
                    aria-label={`Show ${speaker.name}`}
                    title={speaker.name}
                    onClick={() => setFlowIndex(idx)}
                    className={`${styles.dotButton} ${active ? styles.dotActive : ""}`}
                  />
                );
              })}
            </div>
          </div>
        )}
      </div>

      {activeSpeaker && (
        <div
          className={styles.spotlightBackdrop}
          role="presentation"
          onClick={closeSpotlight}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="spotlight-speaker-name"
            className={styles.spotlightWrap}
            onClick={(event) => event.stopPropagation()}
          >
            <div className={styles.spotlightShadow} aria-hidden="true" />
            <div className={styles.spotlightTape} aria-hidden="true" />

            <div className={styles.spotlightCard}>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeSpotlight}
                className={styles.closeButton}
                aria-label="Close speaker postcard"
              >
                ×
              </button>

              <div className={styles.spotlightGrid}>
                <div className={styles.spotlightMedia}>
                  <div className={styles.spotlightStampRow}>
                    <span className={styles.stampIndex}>
                      SPEAKER {formatIndex(selectedIndex)} / {formatTotal(total)}
                    </span>
                    <span className={styles.stampTag}>{activeSpeaker.tag}</span>
                  </div>

                  <div className={styles.spotlightPhotoFrame}>
                    <Image
                      src={activeSpeaker.image}
                      alt={activeSpeaker.name}
                      fill
                      sizes="(max-width: 760px) 84vw, 320px"
                      className={styles.portrait}
                      priority
                    />
                  </div>
                </div>

                <div className={styles.spotlightInfo}>
                  <h2 id="spotlight-speaker-name" className={styles.spotlightName}>
                    {activeSpeaker.name}
                  </h2>
                  <p className={styles.spotlightRoleLine}>
                    {activeSpeaker.role} — <strong>{activeSpeaker.company}</strong>
                  </p>

                  <div className={styles.spotlightDivider} aria-hidden="true" />

                  {!showAbout ? (
                    <div className={styles.summaryView}>
                      <p className={styles.summaryLead}>{activeSpeaker.shortBio}</p>

                      <button
                        type="button"
                        onClick={() => setShowAbout(true)}
                        className={styles.aboutTrigger}
                      >
                        <span className={styles.aboutTriggerLabel}>ABOUT</span>
                        <span className={styles.aboutTriggerText}>
                          Read about {getShortName(activeSpeaker.name)}
                        </span>
                        <span className={styles.aboutTriggerArrow} aria-hidden="true">
                          →
                        </span>
                      </button>

                      <div className={styles.spotlightMetaLinks}>
                        <Link
                          href={`/speakers/${activeSpeaker.slug}`}
                          className={styles.fullPageLink}
                        >
                          Open full speaker page ↗
                        </Link>
                      </div>
                    </div>
                  ) : (
                    <div className={styles.aboutView}>
                      <div className={styles.aboutHeader}>
                        <span className={styles.aboutBadge}>
                          ABOUT {getShortName(activeSpeaker.name).toUpperCase()}
                        </span>
                        <button
                          type="button"
                          onClick={() => setShowAbout(false)}
                          className={styles.backToSummaryBtn}
                        >
                          ← Summary
                        </button>
                      </div>

                      <div className={styles.aboutScroll}>
                        {activeSpeaker.about.map((paragraph, i) => (
                          <p key={i} className={styles.aboutParagraph}>
                            {paragraph}
                          </p>
                        ))}

                        <div className={styles.highlightsBox}>
                          <p className={styles.highlightsHeading}>HIGHLIGHTS</p>
                          <ul className={styles.highlightsList}>
                            {activeSpeaker.highlights.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className={styles.spotlightMetaLinks}>
                        <Link
                          href={`/speakers/${activeSpeaker.slug}`}
                          className={styles.fullPageLink}
                        >
                          Open dedicated page ↗
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className={styles.spotlightNav}>
                <button
                  type="button"
                  onClick={() => navigateSpotlight(-1)}
                  className={styles.navButton}
                >
                  ← Prev Speaker
                </button>
                <span className={styles.navCounter}>
                  {formatIndex(selectedIndex)} / {formatTotal(total)}
                </span>
                <button
                  type="button"
                  onClick={() => navigateSpotlight(1)}
                  className={styles.navButton}
                >
                  Next Speaker →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
