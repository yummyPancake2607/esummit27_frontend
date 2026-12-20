import { Roboto_Slab } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import type { Speaker } from "../data/speakers";
import styles from "./SpeakersPage.module.css";

const robotoSlab = Roboto_Slab({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

export function AllSpeakersPage({ speakers }: { speakers: Speaker[] }) {
  return (
    <section
      className={`${styles.page} ${robotoSlab.className}`}
      aria-labelledby="all-speakers-heading"
    >
      <div className={styles.pageDiamondBackdrop} aria-hidden="true" />
      <div className={styles.backdropVignette} aria-hidden="true" />

      <div className={styles.allSection}>
        <div className={styles.allHeader}>
          <span className={styles.allEyebrow}>
            E-SUMMIT IIIT NAGPUR · {String(speakers.length).padStart(2, "0")} SPEAKERS
          </span>
          <h1 id="all-speakers-heading" className={styles.allTitle}>
            ALL SPEAKERS
          </h1>
        </div>

        <ul className={styles.simpleGrid} aria-label="All speakers">
          {speakers.map((speaker, index) => (
            <li key={speaker.slug} className={styles.simpleItem}>
              <Link href={`/speakers/${speaker.slug}`} className={styles.simpleCard}>
                <div className={styles.simplePhotoFrame}>
                  <Image
                    src={speaker.image}
                    alt={speaker.name}
                    fill
                    sizes="(max-width: 600px) 92vw, (max-width: 960px) 44vw, (max-width: 1120px) 30vw, 290px"
                    className={styles.portrait}
                  />
                </div>

                <div className={styles.simpleCardBody}>
                  <div className={styles.simpleMetaRow}>
                    <span className={styles.simpleIndex}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className={styles.simpleDivisionTag}>{speaker.tag}</span>
                  </div>

                  <h2 className={styles.simpleName}>{speaker.name}</h2>
                  <p className={styles.simpleRole}>{speaker.role}</p>
                  <p className={styles.simpleCompany}>{speaker.company}</p>

                  <div className={styles.simpleCardFooter} aria-hidden="true">
                    <span>View profile</span>
                    <span className={styles.simpleCardArrow}>→</span>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
