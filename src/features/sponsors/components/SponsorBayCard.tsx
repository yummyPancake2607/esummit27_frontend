"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import type { SponsorSlot } from "@/features/sponsors/data/sponsorsData";
import styles from "./SponsorsPage.module.css";

interface SponsorBayCardProps {
  slot: SponsorSlot;
  index: number;
  ignited: boolean;
  onInquire: (slot: SponsorSlot) => void;
}

export function SponsorBayCard({ slot, index, ignited, onInquire }: SponsorBayCardProps) {
  const diagonalStep = Math.floor(index / 4) + (index % 4);
  const hasName = Boolean(slot.name?.trim());
  const displayName = slot.name?.trim() || "SLOT AVAILABLE";
  const websiteUrl = slot.websiteUrl?.trim() || null;

  const cardContent = (
    <>
      <span className={styles.borderBeam} aria-hidden="true" />
      <span className={styles.plateSurface} aria-hidden="true" />
      <span className={styles.bolts} aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </span>

      <span className={styles.hud}>
        <span>
          BAY <b>{"//"}</b> {slot.bayNumber}
        </span>
        <span className={styles.status}>
          <span className={styles.ledBars}>
            <i />
            <i />
            <i />
          </span>
          <span className={styles.lockedLabel}>LOCKED</span>
          <span className={styles.readyLabel}>READY</span>
        </span>
      </span>

      <span className={styles.chamber} data-populated={Boolean(slot.logoUrl)}>
        <span className={styles.worklight} aria-hidden="true" />
        <span className={styles.lightCone} aria-hidden="true" />
        <span className={styles.bayWatermark} aria-hidden="true">
          {slot.bayNumber}
        </span>
        <span className={styles.reticle} aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
          <span />
        </span>
        {slot.logoUrl && (
          <span className={styles.logoFrame} data-photo-glaze="true">
            <Image
              src={slot.logoUrl}
              alt={slot.name ?? `Bay ${slot.bayNumber} sponsor`}
              fill
              unoptimized
              sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 90vw"
              className={styles.logo}
            />
          </span>
        )}
        <span className={styles.laser} aria-hidden="true" />
        <span className={`${styles.door} ${styles.doorTop}`} aria-hidden="true">
          <span>{slot.partnerType}</span>
        </span>
        <span className={`${styles.door} ${styles.doorBottom}`} aria-hidden="true">
          <span className={styles.lockPlate}>Ⅱ</span>
          <span className={styles.shutterStamp}>
            SECTOR 04 <b>·</b> {slot.bayNumber}
          </span>
        </span>
        <span className={styles.arrivalGlint} aria-hidden="true" />
      </span>

      <span className={styles.nameplate} data-populated={hasName}>
        <span className={styles.nameplateLeft}>
          <span className={styles.nameplatePip} aria-hidden="true" />
          <span className={hasName ? styles.nameplateName : styles.nameplatePlaceholder}>
            {displayName}
          </span>
        </span>
        <span className={styles.nameplateRight}>
          <span className={styles.nameplateTag}>{slot.partnerType}</span>
          <ArrowUpRight className={styles.cardArrow} size={13} strokeWidth={2} aria-hidden="true" />
        </span>
      </span>

      <span className={styles.hoverSheen} aria-hidden="true" />
      <span className={styles.glare} aria-hidden="true" />
    </>
  );

  return (
    <li
      className={styles.slot}
      style={
        {
          "--entry-delay": `${150 + diagonalStep * 26}ms`,
          "--scan-delay": `${320 + diagonalStep * 26}ms`,
          "--beam-delay": `-${(index * 0.35).toFixed(2)}s`,
        } as CSSProperties
      }
    >
      <div className={styles.card} data-open={ignited}>
        {websiteUrl ? (
          <a
            href={websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.plate} data-forge-surface
            aria-label={`Visit ${displayName} website`}
          >
            {cardContent}
          </a>
        ) : (
          <button
            type="button"
            className={styles.plate} data-forge-surface
            aria-label={
              hasName
                ? `View sponsor ${displayName} in bay ${slot.bayNumber}`
                : `View bay ${slot.bayNumber} sponsorship slot`
            }
            aria-haspopup="dialog"
            onClick={() => onInquire(slot)}
          >
            {cardContent}
          </button>
        )}
      </div>
    </li>
  );
}
