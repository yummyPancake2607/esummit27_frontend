"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Roboto_Slab } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState, type CSSProperties } from "react";
import type { Speaker } from "../data/speakers";
import { HangingTie } from "./HangingTie";
import { SpeakerFilmReel } from "./SpeakerFilmReel";
import type { ShutterState } from "@/features/home/components/HomeHero";
import styles from "./SpeakersPage.module.css";

const robotoSlab = Roboto_Slab({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

const FLOW_INTERVAL_MS = 2800;

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 72 : -72,
    opacity: 0,
    scale: 0.94,
    rotate: direction > 0 ? 3.5 : -3.5,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    rotate: 0,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -72 : 72,
    opacity: 0,
    scale: 0.94,
    rotate: direction > 0 ? -3.5 : 3.5,
  }),
};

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
  const [slideState, setSlideState] = useState<{ index: number; direction: 1 | -1 }>({
    index: 0,
    direction: 1,
  });
  const [isHoveringCard, setIsHoveringCard] = useState(false);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [showAbout, setShowAbout] = useState(false);

  const flowIndex = slideState.index;
  const slideDirection = slideState.direction;
  const total = speakers.length;
  const currentSpeaker = speakers[flowIndex] ?? speakers[0];
  const nextSpeaker = total > 1 ? speakers[(flowIndex + 1) % total] : null;

  const selectedIndex = selectedSlug
    ? speakers.findIndex((speaker) => speaker.slug === selectedSlug)
    : -1;
  const activeSpeaker = selectedIndex >= 0 ? speakers[selectedIndex] : null;

  const isFlowActive = shutterState === "open" && !activeSpeaker && !isHoveringCard && total > 1;

  useEffect(() => {
    if (!isFlowActive) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setTimeout(() => {
      setSlideState((prev) => ({ index: (prev.index + 1) % total, direction: 1 }));
    }, FLOW_INTERVAL_MS);

    return () => window.clearTimeout(timer);
  }, [isFlowActive, flowIndex, total]);

  const goToSlide = useCallback(
    (nextIndex: number, direction?: 1 | -1) => {
      if (total === 0) return;
      const wrapped = ((nextIndex % total) + total) % total;
      setSlideState((prev) => ({
        index: wrapped,
        direction: direction ?? (wrapped >= prev.index ? 1 : -1),
      }));
    },
    [total],
  );

  const openSpotlight = useCallback((slug: string) => {
    setSelectedSlug(slug);
    setShowAbout(false);
  }, []);

  const closeSpotlight = useCallback(() => {
    setSelectedSlug(null);
    setShowAbout(false);
  }, []);

  const navigateSpotlight = useCallback(
    (delta: number) => {
      if (selectedIndex < 0 || total === 0) return;
      const nextIndex = (selectedIndex + delta + total) % total;
      setSelectedSlug(speakers[nextIndex].slug);
      setSlideState({ index: nextIndex, direction: delta >= 0 ? 1 : -1 });
      setShowAbout(false);
    },
    [selectedIndex, speakers, total],
  );

  useEffect(() => {
    if (!activeSpeaker) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeSpotlight();
      } else if (event.key === "ArrowRight") {
        navigateSpotlight(1);
      } else if (event.key === "ArrowLeft") {
        navigateSpotlight(-1);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeSpeaker, closeSpotlight, navigateSpotlight]);

  const activeCardVars = currentSpeaker
    ? ({
        "--card-tilt": `${currentSpeaker.tilt}deg`,
        "--tape-left": currentSpeaker.tapeOffset,
        "--tape-tilt": `${currentSpeaker.tapeTilt}deg`,
      } as CSSProperties)
    : undefined;

  if (home) {
    return (
      <section
        className={`${styles.homeShowcase} ${robotoSlab.className}`}
        aria-labelledby="speakers-legacy-heading"
        aria-hidden={shutterState !== "open"}
        inert={shutterState !== "open"}
      >
        <div className={styles.homeLegacyInner}>
          <div className={styles.homeLegacyHeader} data-forge-reveal="" data-forge-dir="up">
            <h2 id="speakers-legacy-heading" className={styles.redOutlineHeading}>
              OUR LEGACY
            </h2>
            <Link href="/speakers" className={styles.showAllLink}>
              Meet all speakers ↗
            </Link>
          </div>

          <SpeakerFilmReel speakers={speakers} />
        </div>
      </section>
    );
  }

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
          <div className={styles.flowStage}>
            <div
              className={styles.flowCardSlot}
              onMouseEnter={() => setIsHoveringCard(true)}
              onMouseLeave={() => setIsHoveringCard(false)}
            >
              {nextSpeaker && (
                <div className={styles.flowDeckPeek} aria-hidden="true">
                  <div className={styles.postcard}>
                    <div className={styles.postcardMeta}>
                      <span className={styles.stampIndex}>
                        NO. {formatIndex((flowIndex + 1) % total)}
                      </span>
                      <span className={styles.stampTag}>{nextSpeaker.tag}</span>
                    </div>
                    <div className={styles.photoFrame}>
                      {nextSpeaker.image && (
                        <Image
                          src={nextSpeaker.image}
                          alt=""
                          fill
                          sizes="(max-width: 640px) 84vw, 380px"
                          className={styles.portrait}
                        />
                      )}
                    </div>
                    <div className={styles.postcardDivider} />
                    <div className={styles.postcardBody}>
                      <p className={styles.speakerName}>{nextSpeaker.name}</p>
                      <p className={styles.speakerRole}>{nextSpeaker.role}</p>
                      <p className={styles.speakerCompany}>{nextSpeaker.company}</p>
                    </div>
                  </div>
                </div>
              )}

              <AnimatePresence mode="popLayout" initial={false} custom={slideDirection}>
                <motion.div
                  key={currentSpeaker.slug}
                  custom={slideDirection}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
                  className={styles.flowMotionSlide}
                >
                  <button
                    type="button"
                    onClick={() => openSpotlight(currentSpeaker.slug)}
                    className={styles.postcardWrap}
                    style={activeCardVars}
                    aria-haspopup="dialog"
                    aria-label={`Highlight postcard for ${currentSpeaker.name}`}
                  >
                    <span className={styles.postcardShadow} aria-hidden="true" />
                    <span className={styles.postcardTape} aria-hidden="true" />

                    <div className={styles.postcard} data-forge-glaze="true">
                      <div className={styles.postcardMeta}>
                        <span className={styles.stampIndex}>NO. {formatIndex(flowIndex)}</span>
                        <span className={styles.stampTag}>{currentSpeaker.tag}</span>
                      </div>

                      <div className={styles.photoFrame} data-photo-glaze="true">
                        {currentSpeaker.image && (
                          <Image
                            src={currentSpeaker.image}
                            alt={currentSpeaker.name}
                            fill
                            sizes="(max-width: 640px) 84vw, 380px"
                            className={styles.portrait}
                            priority
                          />
                        )}
                      </div>

                      <div className={styles.postcardDivider} aria-hidden="true" />

                      <div className={styles.postcardBody}>
                        <h2 className={styles.speakerName}>{currentSpeaker.name}</h2>
                        <p className={styles.speakerRole}>{currentSpeaker.role}</p>
                        <p className={styles.speakerCompany}>{currentSpeaker.company}</p>
                      </div>
                    </div>
                  </button>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className={styles.slideshowControls}>
              <button
                type="button"
                className={styles.slideNavBtn}
                onClick={() => goToSlide(flowIndex - 1, -1)}
                aria-label="Previous speaker"
              >
                ←
              </button>

              <div className={styles.dotRail} role="tablist" aria-label="Choose speaker">
                {speakers.map((speaker, idx) => {
                  const active = idx === flowIndex;
                  return (
                    <button
                      key={speaker.slug}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={`Show ${speaker.name}`}
                      title={speaker.name}
                      onClick={() => goToSlide(idx)}
                      className={`${styles.dotButton} ${active ? styles.dotActive : ""}`}
                    >
                      {active && (
                        <span
                          key={flowIndex}
                          className={styles.dotProgress}
                          data-paused={!isFlowActive}
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                className={styles.slideNavBtn}
                onClick={() => goToSlide(flowIndex + 1, 1)}
                aria-label="Next speaker"
              >
                →
              </button>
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

                  <div className={styles.spotlightPhotoFrame} data-photo-glaze="true">
                    {activeSpeaker.image && (
                      <Image
                        src={activeSpeaker.image}
                        alt={activeSpeaker.name}
                        fill
                        sizes="(max-width: 760px) 84vw, 320px"
                        className={styles.portrait}
                        priority
                      />
                    )}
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
