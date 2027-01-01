import Image from "next/image";
import styles from "@/features/home/components/WorkshopsSection.module.css";

export function OrganizerLogo({ slug }: { slug: string }) {
  if (slug === "ai-agent") {
    return (
      <div className={styles.brandTile} aria-label="Microsoft">
        <div className={styles.msGridMark} aria-hidden="true">
          <span style={{ background: "#f25022" }} />
          <span style={{ background: "#7fba00" }} />
          <span style={{ background: "#00a4ef" }} />
          <span style={{ background: "#ffb900" }} />
        </div>
        <span className={styles.msWordmark}>Microsoft</span>
      </div>
    );
  }

  if (slug === "finance") {
    return (
      <div className={styles.brandTile} aria-label="BSE 500 Trading Simulator">
        <svg viewBox="0 0 40 40" className={styles.emblemSvg} aria-hidden="true">
          <rect x="4" y="22" width="7" height="14" rx="1.5" fill="#1b4332" />
          <rect x="16" y="14" width="7" height="22" rx="1.5" fill="#2d6a4f" />
          <rect x="28" y="6" width="7" height="30" rx="1.5" fill="#f14500" />
        </svg>
        <div className={styles.emblemText}>
          <strong>BSE 500</strong>
          <span>FINANCE LAB</span>
        </div>
      </div>
    );
  }

  if (slug === "iot-bootcamp") {
    return (
      <div className={`${styles.brandTile} ${styles.arcLabsTile}`} aria-label="Arc Labs">
        <div className={styles.arcLabsLogoWrap}>
          <Image
            src="/images/workshops/arc-labs-logo.png"
            alt="Arc Labs"
            fill
            sizes="190px"
            className={styles.arcLabsImg}
          />
        </div>
      </div>
    );
  }

  return (
    <div className={styles.brandTile} aria-label="Creator AI Studio">
      <svg viewBox="0 0 40 40" className={styles.emblemSvg} aria-hidden="true">
        <rect x="4" y="8" width="32" height="24" rx="4" fill="#141518" />
        <polygon points="16,14 28,20 16,26" fill="#f4b43a" />
      </svg>
      <div className={styles.emblemText}>
        <strong>CREATOR AI</strong>
        <span>AUTOMATION</span>
      </div>
    </div>
  );
}
