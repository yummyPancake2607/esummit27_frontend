"use client";

import type { ShutterState } from "./HomeHero";
import styles from "./HighlightsSection.module.css";

interface HighlightsSectionProps {
  shutterState: ShutterState;
}

export function HighlightsSection({ shutterState }: HighlightsSectionProps) {
  return (
    <section
      id="highlights"
      className={styles.section}
      aria-labelledby="home-highlights-heading"
      aria-hidden={shutterState !== "open"}
      inert={shutterState !== "open"}
    >
      <div className={styles.inner}>
        <div className={styles.header} data-forge-reveal="" data-forge-dir="up">
          <div className={styles.headingGroup}>
            <h2 id="home-highlights-heading" className={styles.heading}>
              HIGHLIGHTS
            </h2>
            <p className={styles.recapLine}>
              A quick recap of last year&apos;s E-Summit — packed halls, bold ideas, and unforgettable moments.
            </p>
          </div>
          <span className={styles.subtitle}>E-SUMMIT &apos;26 RECAP</span>
        </div>

        <div className={styles.videoFrameShell} data-forge-reveal="" data-forge-dir="snap">
          <div className={styles.videoFrame} data-photo-glaze="true">
            <video
              className={styles.video}
              src="/videos/esum_2026.mp4"
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              aria-label="Last year's E-Summit highlights video"
            />
            <div className={styles.contrastOverlay} aria-hidden="true" />
          </div>
          <span className={styles.frameBoundaryTrace} aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
