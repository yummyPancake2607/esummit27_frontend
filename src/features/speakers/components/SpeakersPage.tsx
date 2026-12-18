"use client";

import Link from "next/link";
import { useEffect, useRef, type PointerEvent } from "react";
import styles from "./SpeakersPage.module.css";

export interface SpeakerItem {
  slug: string;
  name: string;
  role?: string;
  company?: string;
  edition?: string;
}

export default function SpeakersPage({ speakers }: { speakers: SpeakerItem[] }) {
  const tieRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let lastY = window.scrollY;
    let settleTimer: ReturnType<typeof setTimeout> | null = null;

    const onScroll = () => {
      const el = tieRef.current;
      if (!el) return;
      const dy = window.scrollY - lastY;
      lastY = window.scrollY;
      const sway = Math.max(-2.6, Math.min(2.6, -dy * 0.14));
      el.style.setProperty("--tie-rz", `${sway.toFixed(2)}deg`);
      if (settleTimer) clearTimeout(settleTimer);
      settleTimer = setTimeout(() => {
        el.style.setProperty("--tie-rz", "0deg");
      }, 180);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (settleTimer) clearTimeout(settleTimer);
    };
  }, []);

  const handleTieMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = tieRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const px = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));

    // Gentle pendulum + 3D cloth tilt reacting to pointer position
    const rz = (0.5 - px) * 5.2;
    const ry = (px - 0.5) * 14;
    const rx = (0.5 - py) * 7;

    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = 0;
      el.style.setProperty("--tie-rz", `${rz.toFixed(2)}deg`);
      el.style.setProperty("--tie-ry", `${ry.toFixed(2)}deg`);
      el.style.setProperty("--tie-rx", `${rx.toFixed(2)}deg`);
      el.style.setProperty("--sheen-x", `${(px * 100).toFixed(1)}%`);
      el.style.setProperty("--sheen-y", `${(py * 100).toFixed(1)}%`);
    });
  };

  const handleTieLeave = () => {
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    const el = tieRef.current;
    if (!el) return;
    el.style.setProperty("--tie-rz", "0deg");
    el.style.setProperty("--tie-ry", "0deg");
    el.style.setProperty("--tie-rx", "0deg");
  };

  return (
    <section className={styles.page} aria-labelledby="speakers-legacy-heading">
      <div className={styles.backdropGlow} aria-hidden="true" />

      {/* Hanging maroon, navy & white regimental striped silk tie */}
      <div
        className={styles.tieAnchor}
        onPointerMove={handleTieMove}
        onPointerLeave={handleTieLeave}
        aria-hidden="true"
      >
        <div ref={tieRef} className={styles.tieSwing}>
          <svg
            className={styles.tieSvg}
            viewBox="0 0 220 700"
            preserveAspectRatio="none"
            fill="none"
          >
            <defs>
              <clipPath id="tie-silhouette">
                <polygon points="36,0 184,0 206,568 110,698 14,568" />
              </clipPath>

              {/* Diagonal woven silk twill regimental stripes */}
              <pattern
                id="tie-stripes"
                width="160"
                height="160"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(-42)"
              >
                <rect width="160" height="160" fill="#5e1b22" />
                {/* Subtle woven twill rib lines */}
                <rect x="0" y="0" width="160" height="3" fill="#461117" opacity="0.35" />
                <rect x="0" y="8" width="160" height="2" fill="#7c2830" opacity="0.22" />
                <rect x="0" y="16" width="160" height="3" fill="#461117" opacity="0.32" />
                {/* Navy stripe flanked by crisp white pinstripes */}
                <rect x="0" y="54" width="160" height="4" fill="#f2f3f7" />
                <rect x="0" y="58" width="160" height="28" fill="#171b2b" />
                <rect x="0" y="86" width="160" height="4" fill="#f2f3f7" />
              </pattern>

              {/* Micro silk weave texture */}
              <pattern
                id="tie-weave"
                width="6"
                height="6"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(45)"
              >
                <line x1="0" y1="0" x2="0" y2="6" stroke="#000000" strokeOpacity="0.16" strokeWidth="1.2" />
                <line x1="3" y1="0" x2="3" y2="6" stroke="#ffffff" strokeOpacity="0.06" strokeWidth="1" />
              </pattern>

              {/* Cylindrical fabric fold shading */}
              <linearGradient id="tie-shade" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#050304" stopOpacity="0.46" />
                <stop offset="22%" stopColor="#ffffff" stopOpacity="0.08" />
                <stop offset="52%" stopColor="#ffffff" stopOpacity="0.03" />
                <stop offset="82%" stopColor="#000000" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0.52" />
              </linearGradient>

              <linearGradient id="tie-vertical-depth" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#000000" stopOpacity="0.34" />
                <stop offset="26%" stopColor="#000000" stopOpacity="0.04" />
                <stop offset="85%" stopColor="#000000" stopOpacity="0.08" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0.28" />
              </linearGradient>
            </defs>

            <g clipPath="url(#tie-silhouette)">
              <rect width="220" height="700" fill="url(#tie-stripes)" />
              <rect width="220" height="700" fill="url(#tie-weave)" />
              <rect width="220" height="700" fill="url(#tie-shade)" />
              <rect width="220" height="700" fill="url(#tie-vertical-depth)" />
            </g>

            {/* Subtle crisp white stitched border along the blade & V-tip */}
            <polygon
              points="36,0 184,0 206,568 110,698 14,568"
              stroke="rgba(244, 245, 248, 0.55)"
              strokeWidth="2.2"
              fill="none"
            />
          </svg>
          <div className={styles.tieClothWave} />
          <div className={styles.tieSheen} />
        </div>
      </div>

      <div className={styles.content}>
        <header className={styles.legacyHero}>
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowLine} aria-hidden="true" />
            <span>E-Summit ’27 • Speakers</span>
          </div>
          <h1 id="speakers-legacy-heading" className={styles.legacyTitle}>
            OUR LEGACY
          </h1>
          <p className={styles.subtitle}>
            Founders, investors, and industry leaders who have taken the E-Summit stage at IIIT Nagpur—sharing hard-won playbooks, candid lessons, and bold visions.
          </p>
        </header>

        <ul className={styles.rosterGrid} aria-label="Speakers roster">
          {speakers.map(({ slug, name, role, company, edition }) => (
            <li key={slug}>
              <Link href={`/speakers/${slug}`} className={styles.speakerCard}>
                <div>
                  <div className={styles.cardTop}>
                    <span className={styles.editionTag}>{edition ?? "E-Summit ’27"}</span>
                    <span className={styles.cardArrow} aria-hidden="true">→</span>
                  </div>
                  <h2 className={styles.speakerName}>{name}</h2>
                  <p className={styles.speakerRole}>
                    {role ?? "Keynote Speaker"}
                    {company ? ` • ${company}` : " • Speaker lineup announcement coming soon"}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
