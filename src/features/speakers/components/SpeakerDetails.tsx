import { Roboto_Slab } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import type { Speaker } from "../data/speakers";
import { HangingTie } from "./HangingTie";
import { SpeakerWheelCard } from "./SpeakerWheelCard";
import styles from "./SpeakersPage.module.css";

const robotoSlab = Roboto_Slab({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

export function SpeakerDetails({
  speaker,
  index,
  total,
}: {
  speaker: Speaker;
  index: number;
  total: number;
}) {
  const num = String(index + 1).padStart(2, "0");
  const totalStr = String(total).padStart(2, "0");

  return (
    <section
      className={`${styles.page} ${robotoSlab.className}`}
      aria-labelledby="speaker-detail-heading"
    >
      <div className={styles.pageDiamondBackdrop} aria-hidden="true" />
      <div className={styles.backdropVignette} aria-hidden="true" />
      <HangingTie />

      <div className={styles.detailWrap}>
        <Link href="/speakers" className={styles.showAllLink}>
          ← Our speakers
        </Link>

        <div className={styles.detailPostcardWrap}>
          <div className={styles.spotlightShadow} aria-hidden="true" />
          <div className={styles.spotlightTape} aria-hidden="true" />

          <article className={styles.spotlightCard}>
            <div className={styles.spotlightGrid}>
              <div className={styles.spotlightMedia}>
                <div className={styles.spotlightPhotoFrame}>
                  {speaker.image ? (
                    <Image
                      src={speaker.image}
                      alt={speaker.name}
                      fill
                      sizes="(max-width: 760px) 84vw, 320px"
                      className={styles.portrait}
                      priority
                    />
                  ) : (
                    <SpeakerWheelCard speaker={speaker} hideCaption />
                  )}
                </div>
              </div>

              <div className={styles.spotlightInfo}>
                <h1 id="speaker-detail-heading" className={styles.spotlightName}>
                  {speaker.name}
                </h1>
                <p className={styles.spotlightRoleLine}>
                  {speaker.role} — <strong>{speaker.company}</strong>
                </p>

                <div className={styles.spotlightDivider} aria-hidden="true" />

                <div className={styles.aboutView}>
                  {speaker.about.map((paragraph, i) => (
                    <p key={i} className={styles.aboutParagraph}>
                      {paragraph}
                    </p>
                  ))}

                  <div className={styles.highlightsBox}>
                    <p className={styles.highlightsHeading}>HIGHLIGHTS</p>
                    <ul className={styles.highlightsList}>
                      {speaker.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
