"use client";

import Image from "next/image";
import { useId } from "react";
import type { Speaker } from "../data/speakers";
import styles from "./SpeakerWheelCard.module.css";

interface SpeakerWheelCardProps {
  speaker: Speaker;
  compact?: boolean;
  hideCaption?: boolean;
  silhouette?: boolean;
}

function buildGearTeethPath(
  cx: number,
  cy: number,
  teeth: number,
  rRoot: number,
  rTip: number,
): string {
  const step = (2 * Math.PI) / teeth;
  const pts: string[] = [];
  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.24;
    const a2 = a0 + step * 0.38;
    const a3 = a0 + step * 0.62;
    const a4 = a0 + step * 0.76;
    pts.push(
      `${i === 0 ? "M" : "L"} ${(cx + rRoot * Math.cos(a0)).toFixed(2)} ${(cy + rRoot * Math.sin(a0)).toFixed(2)}`,
      `L ${(cx + rRoot * Math.cos(a1)).toFixed(2)} ${(cy + rRoot * Math.sin(a1)).toFixed(2)}`,
      `L ${(cx + rTip * Math.cos(a2)).toFixed(2)} ${(cy + rTip * Math.sin(a2)).toFixed(2)}`,
      `L ${(cx + rTip * Math.cos(a3)).toFixed(2)} ${(cy + rTip * Math.sin(a3)).toFixed(2)}`,
      `L ${(cx + rRoot * Math.cos(a4)).toFixed(2)} ${(cy + rRoot * Math.sin(a4)).toFixed(2)}`,
    );
  }
  return `${pts.join(" ")} Z`;
}

function buildFigure8BeltPath(
  cx1: number,
  cy1: number,
  r1: number,
  cx2: number,
  cy2: number,
  r2: number,
): string {
  // Exact internal cross-tangent figure-8 belt wrapping counter-clockwise over top gear
  // and clockwise around bottom gear.
  const dx = cx2 - cx1;
  const dy = cy2 - cy1;
  const d = Math.hypot(dx, dy);
  const baseAngle = Math.atan2(dy, dx);
  const alpha = Math.acos(Math.min(1, Math.max(-1, (r1 + r2) / d)));

  // Tangent points for crossing lines:
  // Line A: top-right of C1 -> bottom-left of C2
  const a1 = baseAngle - alpha;
  const a2 = baseAngle + Math.PI - alpha;
  const p1A = { x: cx1 + r1 * Math.cos(a1), y: cy1 + r1 * Math.sin(a1) };
  const p2A = { x: cx2 + r2 * Math.cos(a2), y: cy2 + r2 * Math.sin(a2) };

  // Line B: top-left of C1 -> bottom-right of C2
  const b1 = baseAngle + alpha;
  const b2 = baseAngle + Math.PI + alpha;
  const p1B = { x: cx1 + r1 * Math.cos(b1), y: cy1 + r1 * Math.sin(b1) };
  const p2B = { x: cx2 + r2 * Math.cos(b2), y: cy2 + r2 * Math.sin(b2) };

  // Trace: Top-left of C1 (p1B) -> CCW major arc over top of C1 -> p1A -> straight cross to p2A
  // -> CCW/CW major arc around bottom of C2 -> p2B -> straight cross back to p1B
  return [
    `M ${p1B.x.toFixed(2)} ${p1B.y.toFixed(2)}`,
    `A ${r1} ${r1} 0 1 1 ${p1A.x.toFixed(2)} ${p1A.y.toFixed(2)}`,
    `L ${p2A.x.toFixed(2)} ${p2A.y.toFixed(2)}`,
    `A ${r2} ${r2} 0 1 0 ${p2B.x.toFixed(2)} ${p2B.y.toFixed(2)}`,
    `L ${p1B.x.toFixed(2)} ${p1B.y.toFixed(2)}`,
  ].join(" ");
}

function ChainringBackground() {
  const uid = useId().replace(/:/g, "");
  const beltId = `${uid}-belt`;
  const topMaskId = `${uid}-top-mask`;
  const botMaskId = `${uid}-bot-mask`;

  // Top smaller 6-cutout chainring (shifted slightly right, near top)
  const cx1 = 140;
  const cy1 = 96;
  const topGear = buildGearTeethPath(cx1, cy1, 24, 50, 57);

  // Bottom larger 5-arm chainring (shifted slightly left, lower half)
  const cx2 = 114;
  const cy2 = 296;
  const botGear = buildGearTeethPath(cx2, cy2, 32, 74, 83);

  // Continuous figure-8 belt wrapping outside both chainrings with safe margin inside 254x416
  const beltPath = buildFigure8BeltPath(cx1, cy1, 67, cx2, cy2, 93);

  return (
    <svg
      viewBox="0 0 254 416"
      preserveAspectRatio="xMidYMid meet"
      className={styles.patternSvg}
      aria-hidden="true"
    >
      <defs>
        <path id={beltId} d={beltPath} />

        {/* 6 sector cutouts for top chainring */}
        <mask id={topMaskId}>
          <rect width="254" height="416" fill="white" />
          <circle cx={cx1} cy={cy1} r="15" fill="black" />
          {Array.from({ length: 6 }, (_, i) => {
            const a1 = ((i * 60 + 10) * Math.PI) / 180;
            const a2 = ((i * 60 + 50) * Math.PI) / 180;
            const rIn = 22;
            const rOut = 41;
            const d = [
              `M ${(cx1 + rIn * Math.cos(a1)).toFixed(1)} ${(cy1 + rIn * Math.sin(a1)).toFixed(1)}`,
              `L ${(cx1 + rOut * Math.cos(a1)).toFixed(1)} ${(cy1 + rOut * Math.sin(a1)).toFixed(1)}`,
              `A ${rOut} ${rOut} 0 0 1 ${(cx1 + rOut * Math.cos(a2)).toFixed(1)} ${(cy1 + rOut * Math.sin(a2)).toFixed(1)}`,
              `L ${(cx1 + rIn * Math.cos(a2)).toFixed(1)} ${(cy1 + rIn * Math.sin(a2)).toFixed(1)}`,
              `A ${rIn} ${rIn} 0 0 0 ${(cx1 + rIn * Math.cos(a1)).toFixed(1)} ${(cy1 + rIn * Math.sin(a1)).toFixed(1)} Z`,
            ].join(" ");
            const bh = ((i * 60) * Math.PI) / 180;
            return (
              <g key={i}>
                <path d={d} fill="black" />
                <circle
                  cx={Number((cx1 + 45 * Math.cos(bh)).toFixed(3))}
                  cy={Number((cy1 + 45 * Math.sin(bh)).toFixed(3))}
                  r="2.2"
                  fill="black"
                />
              </g>
            );
          })}
        </mask>

        {/* 5 wide cutouts for bottom larger chainring */}
        <mask id={botMaskId}>
          <rect width="254" height="416" fill="white" />
          <circle cx={cx2} cy={cy2} r="44" fill="black" />
          {Array.from({ length: 5 }, (_, i) => {
            const a1 = ((i * 72 + 12) * Math.PI) / 180;
            const a2 = ((i * 72 + 60) * Math.PI) / 180;
            const rIn = 49;
            const rOut = 66;
            const d = [
              `M ${(cx2 + rIn * Math.cos(a1)).toFixed(1)} ${(cy2 + rIn * Math.sin(a1)).toFixed(1)}`,
              `L ${(cx2 + rOut * Math.cos(a1)).toFixed(1)} ${(cy2 + rOut * Math.sin(a1)).toFixed(1)}`,
              `A ${rOut} ${rOut} 0 0 1 ${(cx2 + rOut * Math.cos(a2)).toFixed(1)} ${(cy2 + rOut * Math.sin(a2)).toFixed(1)}`,
              `L ${(cx2 + rIn * Math.cos(a2)).toFixed(1)} ${(cy2 + rIn * Math.sin(a2)).toFixed(1)}`,
              `A ${rIn} ${rIn} 0 0 0 ${(cx2 + rIn * Math.cos(a1)).toFixed(1)} ${(cy2 + rIn * Math.sin(a1)).toFixed(1)} Z`,
            ].join(" ");
            const bh = ((i * 72 + 36) * Math.PI) / 180;
            return (
              <g key={i}>
                <path d={d} fill="black" />
                <circle
                  cx={Number((cx2 + 57 * Math.cos(bh)).toFixed(3))}
                  cy={Number((cy2 + 57 * Math.sin(bh)).toFixed(3))}
                  r="2.6"
                  fill="black"
                />
              </g>
            );
          })}
        </mask>
      </defs>

      {/* Static chainrings */}
      <path d={topGear} fill="#282a2d" opacity="0.88" mask={`url(#${topMaskId})`} />
      <path d={botGear} fill="#282a2d" opacity="0.88" mask={`url(#${botMaskId})`} />

      {/* Continuous figure-8 belt lettering */}
      <text className={styles.beltText}>
        <textPath href={`#${beltId}`} startOffset="0%">
          IDEATE.BUILD.LAUNCH.SCALE.REPEAT.IDEATE.BUILD.LAUNCH.SCALE.REPEAT.IDEATE.BUILD.LAUNCH.SCALE.REPEAT.IDEATE.BUILD.LAUNCH.SCALE.REPEAT.
        </textPath>
      </text>
    </svg>
  );
}

export function SpeakerWheelCard({
  speaker,
  compact = false,
  hideCaption = true,
  silhouette = false,
}: SpeakerWheelCardProps) {
  const src = speaker.cutoutImage ?? speaker.image;
  const allowSideOverflow = speaker.slug === "ankit-jha";

  return (
    <div className={compact ? styles.cardWrap : styles.cardWrapClassic}>
      <div
        className={`${styles.card} ${compact ? styles.cardCompact : styles.cardClassic}`}
        data-forge-surface
        data-popout={allowSideOverflow ? "true" : undefined}
        data-silhouette={silhouette ? "true" : undefined}
      >
        {compact ? (
          <>
            {/* Clipped card slab with studio lighting & figure-8 chainring background */}
            <div className={styles.cardSurface} data-photo-glaze="true" aria-hidden="true">
              <div className={styles.patternLayer}>
                <ChainringBackground />
              </div>
              <div className={styles.bottomFade} />
            </div>

            {/* 3D pop-out portrait cutout rising above the card frame */}
            <div className={styles.portraitLayer}>
              {src && (
                <div className={styles.cutoutWrap}>
                  <Image
                    src={src}
                    alt={speaker.name}
                    fill
                    sizes="240px"
                    className={styles.cutoutImg}
                  />
                </div>
              )}
            </div>
          </>
        ) : (
          <>
            {/* Static exact figure-8 chainring + belt text background */}
            <div className={styles.patternLayer} aria-hidden="true">
              <ChainringBackground />
            </div>

            {/* Clean body-outline portrait cutout in front */}
            <div className={styles.portraitLayerClassic}>
              {src && (
                <div className={styles.cutoutWrapClassic}>
                  <Image
                    src={src}
                    alt={speaker.name}
                    fill
                    sizes="(max-width: 760px) 80vw, 340px"
                    className={styles.cutoutImgClassic}
                    priority
                  />
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {!hideCaption && (
        <div className={styles.captionBelow}>
          <span className={styles.captionName}>{speaker.name}</span>
          <span className={styles.captionMeta}>
            {speaker.role} • {speaker.company}
          </span>
        </div>
      )}
    </div>
  );
}
