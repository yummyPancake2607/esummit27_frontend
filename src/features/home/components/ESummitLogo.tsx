"use client";

import { useEffect, useId, useState } from "react";
import styles from "./ESummitLogo.module.css";

type LetterKey = "E" | "S" | "U" | "M1" | "M2" | "I" | "T";

export function ESummitLogo() {
  const logoId = useId().replace(/:/g, "");
  const [hovered, setHovered] = useState<LetterKey | null>(null);
  const [tapped, setTapped] = useState<LetterKey | null>(null);

  useEffect(() => {
    if (!tapped) return;
    const timer = setTimeout(() => setTapped(null), 1800);
    return () => clearTimeout(timer);
  }, [tapped]);

  const active = hovered ?? tapped;

  function letterProps(letter: LetterKey, label: string) {
    const isActive = active === letter;
    return {
      role: "group" as const,
      "aria-label": label,
      "data-active": isActive ? "true" : undefined,
      onPointerEnter: () => setHovered(letter),
      onPointerLeave: () => setHovered((prev) => (prev === letter ? null : prev)),
      onClick: () => setTapped(letter),
    };
  }

  return (
    <div className={styles.logoWrap} data-active-letter={active ?? ""}>
      <svg
        className={styles.logoSvg}
        viewBox="0 0 1000 335"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <filter id={`${logoId}-esummit-cast-shadow`} x="-15%" y="-20%" width="140%" height="150%">
            <feDropShadow dx="7" dy="10" stdDeviation="2.5" floodColor="#000000" floodOpacity="0.46" />
          </filter>
          <filter id={`${logoId}-esummit-gold-glow`} x="-22%" y="-25%" width="150%" height="160%">
            <feDropShadow dx="0" dy="0" stdDeviation="7" floodColor="#f4b43a" floodOpacity="0.82" />
            <feDropShadow dx="8" dy="11" stdDeviation="3" floodColor="#000000" floodOpacity="0.52" />
          </filter>
          <clipPath id={`${logoId}-crane-hoist-clip`}>
            <rect x="310" y="50" width="290" height="290" />
          </clipPath>
        </defs>

        {/* ================= E : Filing Cabinet Drawers ================= */}
        <g className={`${styles.letter} ${styles.letterE}`} {...letterProps("E", "Letter E filing cabinet")}>
          <rect x="16" y="42" width="204" height="274" fill="transparent" />
          <g className={styles.letterBody} filter={active === "E" ? `url(#${logoId}-esummit-gold-glow)` : `url(#${logoId}-esummit-cast-shadow)`}>
            {/* Block E Silhouette */}
            <path
              d="M 22 50 H 212 V 114 H 92 V 156 H 184 V 198 H 92 V 240 H 212 V 304 H 22 Z"
              fill="#ffffff"
            />
            {/* Dark interior recesses for drawer bays */}
            <rect x="92" y="114" width="96" height="42" fill="#1b1d1e" opacity="0.92" />
            <rect x="92" y="198" width="96" height="42" fill="#1b1d1e" opacity="0.92" />

            {/* Upper Drawer Rail */}
            <g className={styles.drawerRail}>
              <rect x="92" y="139" width="84" height="7" fill="#ffffff" stroke="#1b1d1e" strokeWidth="2" />
              <circle cx="104" cy="142.5" r="1.6" fill="#1b1d1e" />
              <circle cx="134" cy="142.5" r="1.6" fill="#1b1d1e" />
              <circle cx="164" cy="142.5" r="1.6" fill="#1b1d1e" />
            </g>

            {/* Upper Sliding Filing Drawer */}
            <g className={styles.drawerUpper}>
              {/* Manila Folders inside Upper Drawer */}
              <g className={styles.drawerFilesUpper}>
                <polygon points="102,132 108,116 116,116 110,132" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.8" />
                <polygon points="112,132 118,115 127,115 121,132" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.8" />
                <polygon points="122,132 129,117 137,117 131,132" fill="#f7e3b5" stroke="#1b1d1e" strokeWidth="1.8" />
                <polygon points="133,132 139,115 148,115 142,132" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.8" />
                <polygon points="144,132 150,116 159,116 153,132" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.8" />
                <polygon points="154,132 161,115 170,115 164,132" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.8" />
                <polygon points="165,132 172,117 180,117 174,132" fill="#f4b43a" stroke="#1b1d1e" strokeWidth="1.8" />
              </g>
              {/* Drawer Side & Front Tray */}
              <polygon points="94,130 184,130 198,138 106,138" fill="#e7e6e1" stroke="#1b1d1e" strokeWidth="2" />
              <rect x="104" y="136" width="96" height="17" fill="#ffffff" stroke="#1b1d1e" strokeWidth="2.2" />
              {/* Drawer Pull / Handle */}
              <rect x="184" y="141" width="10" height="7" rx="1.5" fill="#1b1d1e" />
            </g>

            {/* Lower Drawer Rail */}
            <g className={styles.drawerRail}>
              <rect x="92" y="224" width="84" height="7" fill="#ffffff" stroke="#1b1d1e" strokeWidth="2" />
              <circle cx="104" cy="227.5" r="1.6" fill="#1b1d1e" />
              <circle cx="134" cy="227.5" r="1.6" fill="#1b1d1e" />
              <circle cx="164" cy="227.5" r="1.6" fill="#1b1d1e" />
            </g>

            {/* Lower Sliding Filing Drawer */}
            <g className={styles.drawerLower}>
              {/* Manila Folders inside Lower Drawer */}
              <g className={styles.drawerFilesLower}>
                <polygon points="102,217 108,200 116,200 110,217" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.8" />
                <polygon points="113,217 120,199 128,199 122,217" fill="#f4b43a" stroke="#1b1d1e" strokeWidth="1.8" />
                <polygon points="124,217 130,201 139,201 133,217" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.8" />
                <polygon points="135,217 141,199 150,199 144,217" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.8" />
                <polygon points="146,217 152,201 161,201 155,217" fill="#f7e3b5" stroke="#1b1d1e" strokeWidth="1.8" />
                <polygon points="157,217 163,199 172,199 166,217" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.8" />
                <polygon points="168,217 174,202 182,202 176,217" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.8" />
              </g>
              {/* Drawer Side & Front Tray */}
              <polygon points="94,215 184,215 198,223 106,223" fill="#e7e6e1" stroke="#1b1d1e" strokeWidth="2" />
              <rect x="104" y="221" width="96" height="17" fill="#ffffff" stroke="#1b1d1e" strokeWidth="2.2" />
              {/* Drawer Pull / Handle */}
              <rect x="184" y="226" width="10" height="7" rx="1.5" fill="#1b1d1e" />
            </g>
          </g>
        </g>

        {/* ================= S : Solid Architectural Block ================= */}
        <g className={`${styles.letter} ${styles.letterS}`} {...letterProps("S", "Letter S")}>
          <rect x="214" y="48" width="194" height="266" fill="transparent" />
          <g className={styles.letterBody} filter={active === "S" ? `url(#${logoId}-esummit-gold-glow)` : `url(#${logoId}-esummit-cast-shadow)`}>
            <path
              d="M 222 50 H 352 V 112 H 290 V 146 H 404 V 304 H 222 V 242 H 336 V 206 H 222 Z"
              fill="#ffffff"
            />
            {/* Subtle highlight brackets that appear on hover */}
            <g className={styles.sBrackets}>
              <path d="M 215 68 V 44 H 239" fill="none" stroke="#f4b43a" strokeWidth="3.5" strokeLinecap="square" />
              <path d="M 411 286 V 310 H 387" fill="none" stroke="#f4b43a" strokeWidth="3.5" strokeLinecap="square" />
            </g>
          </g>
        </g>

        {/* ================= U : Tower Crane & Shipping Container ================= */}
        <g
          className={`${styles.letter} ${styles.letterU}`}
          data-s-active={active === "S" ? "true" : undefined}
          {...letterProps("U", "Letter U tower crane and container")}
        >
          {/* Generous hit zone covering crane mast, jib, and container */}
          <rect x="330" y="4" width="242" height="312" fill="transparent" />
            <g className={styles.letterBody} filter={active === "U" ? `url(#${logoId}-esummit-gold-glow)` : `url(#${logoId}-esummit-cast-shadow)`}>
            {/* Crane Mast Base seated on S */}
            <g className={styles.craneMast}>
              {/* Turntable collar */}
              <rect x="352" y="96" width="38" height="10" fill="#ffffff" stroke="#1b1d1e" strokeWidth="2.2" />
              <rect x="358" y="88" width="26" height="8" fill="#e7e6e1" stroke="#1b1d1e" strokeWidth="2" />
              {/* Mast Lattice Tower */}
              <rect x="360" y="48" width="22" height="40" fill="#ffffff" stroke="#1b1d1e" strokeWidth="2.2" />
              <path d="M 360 48 L 382 68 M 382 48 L 360 68 M 360 68 L 382 88 M 382 68 L 360 88" stroke="#1b1d1e" strokeWidth="1.8" />
              {/* Operator Cab */}
              <path d="M 340 60 H 360 V 86 H 340 L 336 73 Z" fill="#ffffff" stroke="#1b1d1e" strokeWidth="2.2" />
              <rect x="342" y="64" width="12" height="11" fill="#1b1d1e" rx="1" />
              {/* Apex Peak */}
              <polygon points="360,30 371,8 382,30" fill="#ffffff" stroke="#1b1d1e" strokeWidth="2.2" />
              {/* Warning Beacon Light on Peak */}
              <circle className={styles.craneBeacon} cx="371" cy="6" r="4.5" />
            </g>

            {/* Crane Boom + Counter-Jib + Trolley + Container */}
            <g className={styles.craneBoom}>
              {/* Guy-wire cables */}
              <line x1="371" y1="8" x2="336" y2="30" stroke="#1b1d1e" strokeWidth="2" />
              <line x1="371" y1="8" x2="554" y2="30" stroke="#1b1d1e" strokeWidth="2" />
              <line x1="371" y1="8" x2="478" y2="30" stroke="#1b1d1e" strokeWidth="1.5" />

              {/* Counter-Jib & Counterweight */}
              <rect x="332" y="30" width="28" height="18" fill="#ffffff" stroke="#1b1d1e" strokeWidth="2.2" />
              <rect x="334" y="33" width="11" height="12" fill="#1b1d1e" />

              {/* Main Horizontal Lattice Jib */}
              <rect x="360" y="30" width="204" height="18" fill="#ffffff" stroke="#1b1d1e" strokeWidth="2.2" />
              <path
                d="M 360 48 L 377 30 L 394 48 L 411 30 L 428 48 L 445 30 L 462 48 L 479 30 L 496 48 L 513 30 L 530 48 L 547 30 L 564 48"
                fill="none"
                stroke="#1b1d1e"
                strokeWidth="2"
                strokeLinejoin="round"
              />

              {/* Moving Trolley + Hoisted Shipping Container */}
              <g className={styles.craneTrolley}>
                {/* Trolley Carriage on Jib Rail */}
                <rect x="478" y="45" width="32" height="10" rx="2" fill="#ffffff" stroke="#1b1d1e" strokeWidth="2.2" />
                <circle cx="485" cy="50" r="2.2" fill="#1b1d1e" />
                <circle cx="503" cy="50" r="2.2" fill="#1b1d1e" />

                {/* Clipped Hoist Mechanism */}
                <g clipPath={`url(#${logoId}-crane-hoist-clip)`}>
                  <g className={styles.craneHoist}>
                    {/* Continuous Vertical Hoist Cables (extend into trolley) */}
                    <line x1="490" y1="15" x2="490" y2="84" stroke="#1b1d1e" strokeWidth="2.2" />
                    <line x1="498" y1="15" x2="498" y2="84" stroke="#1b1d1e" strokeWidth="2.2" />

                    {/* Pulley Block */}
                    <rect x="485" y="76" width="18" height="12" rx="2" fill="#ffffff" stroke="#1b1d1e" strokeWidth="2.2" />
                    <circle cx="494" cy="82" r="2.5" fill="#1b1d1e" />

                    {/* Pendulum Swinging Hook + Slings + Container */}
                    <g className={styles.craneSwing}>
                      {/* Steel Crane Hook */}
                      <path
                        d="M 494 88 V 95 C 494 101 500 101 500 106 C 500 111 491 112 489 107"
                        fill="none"
                        stroke="#1b1d1e"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                      <circle cx="494" cy="100" r="3" fill="#ffffff" stroke="#1b1d1e" strokeWidth="2" />

                      {/* 4-Way Rigging Slings */}
                      <line x1="494" y1="100" x2="428" y2="128" stroke="#1b1d1e" strokeWidth="2" />
                      <line x1="494" y1="100" x2="446" y2="124" stroke="#1b1d1e" strokeWidth="2" />
                      <line x1="494" y1="100" x2="544" y2="124" stroke="#1b1d1e" strokeWidth="2" />
                      <line x1="494" y1="100" x2="560" y2="128" stroke="#1b1d1e" strokeWidth="2" />

                      {/* 3D Shipping Container (forms U) */}
                      <g className={styles.containerBox}>
                        {/* 3D Top Rim */}
                        <polygon points="424,128 446,122 562,122 542,128" fill="#e7e6e1" stroke="#1b1d1e" strokeWidth="2.2" />
                        {/* 3D Left Door Side */}
                        <polygon points="424,128 442,132 442,304 424,296" fill="#ffffff" stroke="#1b1d1e" strokeWidth="2.4" />
                        {/* Front Corrugated Face */}
                        <rect x="442" y="128" width="120" height="176" fill="#ffffff" stroke="#1b1d1e" strokeWidth="2.4" />
                        {/* Top & Bottom Structural Rails */}
                        <rect x="442" y="128" width="120" height="10" fill="#ffffff" stroke="#1b1d1e" strokeWidth="2" />
                        <rect x="442" y="294" width="120" height="10" fill="#ffffff" stroke="#1b1d1e" strokeWidth="2" />
                        {/* Corrugated Vertical Ribs */}
                        <line x1="458" y1="138" x2="458" y2="294" stroke="#1b1d1e" strokeWidth="2.2" />
                        <line x1="472" y1="138" x2="472" y2="294" stroke="#1b1d1e" strokeWidth="2" />
                        <line x1="486" y1="138" x2="486" y2="294" stroke="#1b1d1e" strokeWidth="2.2" />
                        <line x1="500" y1="138" x2="500" y2="294" stroke="#1b1d1e" strokeWidth="2" />
                        <line x1="514" y1="138" x2="514" y2="294" stroke="#1b1d1e" strokeWidth="2.2" />
                        <line x1="528" y1="138" x2="528" y2="294" stroke="#1b1d1e" strokeWidth="2" />
                        <line x1="542" y1="138" x2="542" y2="294" stroke="#1b1d1e" strokeWidth="2.2" />
                        {/* Side Door Locking Rods */}
                        <line x1="431" y1="136" x2="431" y2="292" stroke="#1b1d1e" strokeWidth="2.2" />
                        <line x1="437" y1="138" x2="437" y2="294" stroke="#1b1d1e" strokeWidth="1.8" />
                        {/* Side Vent / Placard Plate */}
                        <rect x="518" y="168" width="32" height="58" fill="#ffffff" stroke="#1b1d1e" strokeWidth="2" />
                        {/* Corner Castings */}
                        <rect x="442" y="128" width="11" height="10" fill="#ffffff" stroke="#1b1d1e" strokeWidth="2" />
                        <rect x="551" y="128" width="11" height="10" fill="#ffffff" stroke="#1b1d1e" strokeWidth="2" />
                        <rect x="442" y="294" width="11" height="10" fill="#ffffff" stroke="#1b1d1e" strokeWidth="2" />
                        <rect x="551" y="294" width="11" height="10" fill="#ffffff" stroke="#1b1d1e" strokeWidth="2" />
                      </g>
                    </g>
                  </g>
                </g>
              </g>
            </g>
          </g>
        </g>

        {/* ================= M (Bottom Box) & M (Top Jumping Box) ================= */}
        {/* Bottom M Box */}
        <g
          className={`${styles.letter} ${styles.letterM2}`}
          data-top-jumping={active === "M1" ? "true" : undefined}
          {...letterProps("M2", "Bottom M box")}
        >
          <rect x="568" y="170" width="180" height="142" fill="transparent" />
          <g className={styles.letterBody} filter={active === "M2" || active === "M1" ? `url(#${logoId}-esummit-gold-glow)` : `url(#${logoId}-esummit-cast-shadow)`}>
            {/* Left 3D Side Face */}
            <polygon points="570,180 604,194 604,308 570,296" fill="#ffffff" stroke="#1b1d1e" strokeWidth="2.4" strokeLinejoin="round" />
            {/* Angled 3D Top Surface */}
            <polygon points="570,180 712,170 744,184 604,194" fill="#ffffff" stroke="#1b1d1e" strokeWidth="2.4" strokeLinejoin="round" />
            {/* Front M Face with Two Arch Cutouts */}
            <path
              d="M 604 194 L 744 184 V 302 H 712 V 242 C 712 229 690 229 690 242 V 304 H 658 V 244 C 658 231 636 231 636 244 V 306 H 604 Z"
              fill="#ffffff"
              stroke="#1b1d1e"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            {/* Inner 3D Arch Depth Shadows */}
            <path d="M 636 244 V 306 H 644 V 242 C 644 236 640 234 636 244 Z" fill="#1b1d1e" opacity="0.16" />
            <path d="M 690 242 V 304 H 698 V 240 C 698 234 694 232 690 242 Z" fill="#1b1d1e" opacity="0.16" />
          </g>
        </g>

        {/* Top M Box (jumps on bottom M box!) */}
        <g
          className={`${styles.letter} ${styles.letterM1}`}
          data-bottom-heaving={active === "M2" ? "true" : undefined}
          {...letterProps("M1", "Top M box")}
        >
          <rect x="570" y="42" width="176" height="138" fill="transparent" />
          <g className={styles.letterBody} filter={active === "M1" || active === "M2" ? `url(#${logoId}-esummit-gold-glow)` : `url(#${logoId}-esummit-cast-shadow)`}>
            {/* Right 3D Side Face */}
            <polygon points="722,52 742,56 742,174 722,176" fill="#ffffff" stroke="#1b1d1e" strokeWidth="2.4" strokeLinejoin="round" />
            {/* Front Upper M Box with two vertical arch slots */}
            <path
              d="M 572 50 H 722 V 176 L 686 178 V 114 C 686 100 662 100 662 114 V 179 L 632 180 V 114 C 632 100 608 100 608 114 V 180 L 572 178 Z"
              fill="#ffffff"
              stroke="#1b1d1e"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            {/* Inner Arch Depth Lines */}
            <line x1="614" y1="112" x2="614" y2="179" stroke="#1b1d1e" strokeWidth="1.6" opacity="0.3" />
            <line x1="668" y1="112" x2="668" y2="178" stroke="#1b1d1e" strokeWidth="1.6" opacity="0.3" />
          </g>
        </g>

        {/* ================= i : Bouncing Pixel Dot & Pillar ================= */}
        <g className={`${styles.letter} ${styles.letterI}`} {...letterProps("I", "Letter i")}>
          <rect x="748" y="44" width="66" height="266" fill="transparent" />
          <g className={styles.letterBody} filter={active === "I" ? `url(#${logoId}-esummit-gold-glow)` : `url(#${logoId}-esummit-cast-shadow)`}>
            {/* Floating Square Dot */}
            <rect className={styles.iDot} x="752" y="50" width="54" height="54" fill="#ffffff" />
            {/* Vertical Stem */}
            <rect className={styles.iStem} x="752" y="130" width="54" height="174" fill="#ffffff" />
          </g>
        </g>

        {/* ================= T : Heavy Balance Beam / Stamp ================= */}
        <g className={`${styles.letter} ${styles.letterT}`} {...letterProps("T", "Letter T")}>
          <rect x="812" y="44" width="172" height="266" fill="transparent" />
          <g className={styles.letterBody} filter={active === "T" ? `url(#${logoId}-esummit-gold-glow)` : `url(#${logoId}-esummit-cast-shadow)`}>
            <path
              d="M 816 50 H 980 V 116 H 932 V 304 H 864 V 116 H 816 Z"
              fill="#ffffff"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}
