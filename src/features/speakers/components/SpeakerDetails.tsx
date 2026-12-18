import Link from "next/link";
import styles from "./SpeakersPage.module.css";

export function SpeakerDetails({ name }: { name: string }) {
  return (
    <section className={styles.page} aria-labelledby="speaker-detail-heading">
      <div className={styles.backdropGlow} aria-hidden="true" />
      <div className={styles.detailWrap}>
        <Link href="/speakers" className={styles.backLink}>
          <span aria-hidden="true">←</span>
          <span>Back to speakers</span>
        </Link>
        <div className={styles.detailCard}>
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowLine} aria-hidden="true" />
            <span>E-Summit ’27 • Speaker Profile</span>
          </div>
          <h1 id="speaker-detail-heading">{name}</h1>
          <p className={styles.subtitle}>
            Full speaker session topic, timing, and background details will be announced soon.
          </p>
        </div>
      </div>
    </section>
  );
}
