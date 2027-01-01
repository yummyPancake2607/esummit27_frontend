import Image from "next/image";
import { useId } from "react";
import type { TeamMember } from "../data/teamData";
import styles from "./SpeakerStyleMemberCard.module.css";

interface SpeakerStyleMemberCardProps {
  member: TeamMember;
  size?: "apex" | "head" | "pair" | "domain";
  links?: {
    linkedin?: string;
    github?: string;
  };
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
  const dx = cx2 - cx1;
  const dy = cy2 - cy1;
  const d = Math.hypot(dx, dy);
  const baseAngle = Math.atan2(dy, dx);
  const alpha = Math.acos(Math.min(1, Math.max(-1, (r1 + r2) / d)));

  const a1 = baseAngle - alpha;
  const a2 = baseAngle + Math.PI - alpha;
  const p1A = { x: cx1 + r1 * Math.cos(a1), y: cy1 + r1 * Math.sin(a1) };
  const p2A = { x: cx2 + r2 * Math.cos(a2), y: cy2 + r2 * Math.sin(a2) };

  const b1 = baseAngle + alpha;
  const b2 = baseAngle + Math.PI + alpha;
  const p1B = { x: cx1 + r1 * Math.cos(b1), y: cy1 + r1 * Math.sin(b1) };
  const p2B = { x: cx2 + r2 * Math.cos(b2), y: cy2 + r2 * Math.sin(b2) };

  return [
    `M ${p1B.x.toFixed(2)} ${p1B.y.toFixed(2)}`,
    `A ${r1} ${r1} 0 1 1 ${p1A.x.toFixed(2)} ${p1A.y.toFixed(2)}`,
    `L ${p2A.x.toFixed(2)} ${p2A.y.toFixed(2)}`,
    `A ${r2} ${r2} 0 1 0 ${p2B.x.toFixed(2)} ${p2B.y.toFixed(2)}`,
    `L ${p1B.x.toFixed(2)} ${p1B.y.toFixed(2)}`,
  ].join(" ");
}

function ChainringCardBackdrop() {
  const uid = useId().replace(/:/g, "");
  const beltId = `${uid}-belt`;
  const topMaskId = `${uid}-top-mask`;
  const botMaskId = `${uid}-bot-mask`;

  const cx1 = 148;
  const cy1 = 84;
  const topGear = buildGearTeethPath(cx1, cy1, 24, 48, 55);

  const cx2 = 108;
  const cy2 = 296;
  const botGear = buildGearTeethPath(cx2, cy2, 32, 74, 83);

  const beltPath = buildFigure8BeltPath(cx1, cy1, 65, cx2, cy2, 93);

  return (
    <svg
      viewBox="0 0 254 390"
      preserveAspectRatio="xMidYMid slice"
      className={styles.patternSvg}
      aria-hidden="true"
    >
      <defs>
        <path id={beltId} d={beltPath} />

        <mask id={topMaskId}>
          <rect width="254" height="390" fill="white" />
          <circle cx={cx1} cy={cy1} r="14" fill="black" />
          {Array.from({ length: 6 }, (_, i) => {
            const a1 = ((i * 60 + 10) * Math.PI) / 180;
            const a2 = ((i * 60 + 50) * Math.PI) / 180;
            const rIn = 21;
            const rOut = 39;
            const d = [
              `M ${(cx1 + rIn * Math.cos(a1)).toFixed(1)} ${(cy1 + rIn * Math.sin(a1)).toFixed(1)}`,
              `L ${(cx1 + rOut * Math.cos(a1)).toFixed(1)} ${(cy1 + rOut * Math.sin(a1)).toFixed(1)}`,
              `A ${rOut} ${rOut} 0 0 1 ${(cx1 + rOut * Math.cos(a2)).toFixed(1)} ${(cy1 + rOut * Math.sin(a2)).toFixed(1)}`,
              `L ${(cx1 + rIn * Math.cos(a2)).toFixed(1)} ${(cy1 + rIn * Math.sin(a2)).toFixed(1)}`,
              `A ${rIn} ${rIn} 0 0 0 ${(cx1 + rIn * Math.cos(a1)).toFixed(1)} ${(cy1 + rIn * Math.sin(a1)).toFixed(1)} Z`,
            ].join(" ");
            return <path key={i} d={d} fill="black" />;
          })}
        </mask>

        <mask id={botMaskId}>
          <rect width="254" height="390" fill="white" />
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
            return <path key={i} d={d} fill="black" />;
          })}
        </mask>
      </defs>

      <path d={topGear} fill="#282a2d" opacity="0.24" mask={`url(#${topMaskId})`} />
      <path d={botGear} fill="#282a2d" opacity="0.2" mask={`url(#${botMaskId})`} />

      <text className={styles.beltText}>
        <textPath href={`#${beltId}`} startOffset="0%">
          IDEATE.BUILD.LAUNCH.SCALE.REPEAT.IDEATE.BUILD.LAUNCH.SCALE.REPEAT.IDEATE.BUILD.LAUNCH.SCALE.REPEAT.
        </textPath>
      </text>
    </svg>
  );
}

function PlaceholderPortrait({ initials, name }: { initials: string; name: string }) {
  return (
    <div className={styles.placeholderBox} aria-label={`${name} portrait placeholder`}>
      <svg viewBox="0 0 200 240" className={styles.placeholderSvg} aria-hidden="true">
        <defs>
          <linearGradient id={`ph-${initials}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#35383e" />
            <stop offset="100%" stopColor="#1b1d21" />
          </linearGradient>
        </defs>
        <circle cx="100" cy="76" r="36" fill={`url(#ph-${initials})`} />
        <path
          d="M 32 232 C 32 162, 60 132, 100 132 C 140 132, 168 162, 168 232 Z"
          fill={`url(#ph-${initials})`}
        />
      </svg>
      <span className={styles.placeholderMonogram}>{initials}</span>
    </div>
  );
}

export function SpeakerStyleMemberCard({
  member,
  size = "domain",
  links,
}: SpeakerStyleMemberCardProps) {
  return (
    <article className={styles.cardWrap} data-size={size}>
      <div className={styles.card} data-forge-surface>
        <div className={styles.cardSurface} aria-hidden="true">
          <div className={styles.patternLayer}>
            <ChainringCardBackdrop />
          </div>
          <div className={styles.bottomFade} />
        </div>

        <div className={styles.photoFrame} data-photo-glaze="true">
          {member.image ? (
            <Image
              src={member.image}
              alt={member.name}
              fill
              sizes={
                size === "apex"
                  ? "(max-width: 640px) 72vw, 240px"
                  : "(max-width: 640px) 44vw, 180px"
              }
              className={styles.portraitImg}
              style={{ objectPosition: member.objectPosition ?? "center 18%" }}
            />
          ) : (
            <PlaceholderPortrait initials={member.initials} name={member.name} />
          )}
        </div>
      </div>

      <div className={styles.captionBelow}>
        <h3 className={styles.memberName}>{member.name}</h3>
        <p className={styles.memberRole}>{member.roleLabel}</p>
        {member.phone && <a className={styles.memberPhone} href={`tel:+91${member.phone.replace(/\s+/g, "")}`}>{member.phone}</a>}
        {member.subtitle && member.tier !== "pairs" && member.tier !== "domains" && (
          <p className={styles.memberSub}>{member.subtitle}</p>
        )}
        {links && (links.linkedin || links.github) && (
          <div className={styles.socialsRow}>
            {links.linkedin && (
              <a
                href={links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${member.name} on LinkedIn`}
              >
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
            )}
            {links.github && (
              <a
                href={links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${member.name} on GitHub`}
              >
                GitHub <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
