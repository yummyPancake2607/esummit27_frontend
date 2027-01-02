import Link from "next/link";
import { ArrowUpRight, CalendarDays, MapPin } from "lucide-react";
import type { Workshop } from "@/features/events/data/workshops";
import { EventDetailsStage } from "./EventDetailsStage";
import { WorkshopIdentity } from "./WorkshopIdentity";
import { EventRegistration } from "./EventRegistration";
import { workshopPosters } from "@/features/events/data/event-posters";
import styles from "./EventEditorial.module.css";

function getWorkshopContainerColor(asset: string): string {
  if (asset.includes("startup-street")) return "orange";
  if (asset.includes("nagpur-startup")) return "yellow";
  if (asset.includes("hackathon")) return "dark green";
  if (asset.includes("rebranding-wars")) return "blue";
  return "purple";
}

export function WorkshopDetails({ workshop, index }: { workshop: Workshop; index: number }) {
  const speakerLabel =
    workshop.speakerName ??
    workshop.speaker ??
    workshop.hosts?.map((host) => host.name).join(" & ") ??
    "TBA";
  const color = getWorkshopContainerColor(workshop.containerAsset);

  return (
    <EventDetailsStage
      asset={workshop.containerAsset}
      title={workshop.title}
      color={color}
      poster={workshopPosters[workshop.slug]}
      backHref="/events/workshops"
      backLabel="All workshops"
    >
      <div className={`${styles.surface} ${styles.steelCutCards}`}>
        <div className={styles.detailGrid}>
          <div className={styles.mainColumn} data-forge-surface>
            <WorkshopIdentity workshop={workshop} compact horizontal />
            <header className={styles.intro}>
              <span className={styles.eyebrow}>
                WORKSHOP {String(index + 1).padStart(2, "0")} / {workshop.category}
              </span>
              <h1>{workshop.title}</h1>
              <p>{workshop.summary}</p>
            </header>

            <div className={styles.leftActions}>
              <div className={styles.leftMeta}>
                <span className={styles.infoTablet}>
                  <CalendarDays size={14} aria-hidden="true" />
                  {workshop.date}
                </span>
                <span className={styles.infoTablet}>
                  <MapPin size={14} aria-hidden="true" />
                  IIIT Nagpur
                </span>
                <span className={styles.infoTablet}>{workshop.format}</span>
              </div>
              <Link href="/register" className={styles.primary}>
                Register now <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>

            <section className={`${styles.section} ${styles.sectionBox} ${styles.prizesInline}`} data-motion-reveal data-forge-glaze="true">
              <div className={styles.sectionHeading}>
                <h2>Key overview</h2>
                <span>ESSENTIALS</span>
              </div>
              <div className={styles.prizes}>
                <div>
                  <span>Eligibility</span>
                  <strong>Open to all students</strong>
                </div>
                <div>
                  <span>Team size</span>
                  <strong>{workshop.teamSize ?? "Individual"}</strong>
                </div>
                <div>
                  <span>Speaker</span>
                  <strong>{speakerLabel}</strong>
                </div>
                <div>
                  <span>Registration fee</span>
                  <strong>{workshop.registrationFee ?? "TBA"}</strong>
                </div>
              </div>
            </section>
          </div>

          <div id="workshop-registration" className={styles.registrationColumn} data-forge-surface data-forge-reveal="" data-forge-dir="right">
            <EventRegistration
              facts={[
                { label: "Date", value: workshop.date },
                { label: "Venue", value: "IIIT Nagpur" },
                { label: "Format", value: workshop.format },
                { label: "Team size", value: workshop.teamSize },
                { label: "Registration fee", value: workshop.registrationFee },
                { label: "Speaker", value: speakerLabel },
                { label: "Prize pool", value: workshop.prizePool },
              ]}
            />
          </div>
        </div>

        <div className={styles.sectionsGrid}>
          <section className={`${styles.section} ${styles.sectionBox}`} data-motion-reveal data-forge-glaze="true">
            <h2>About the session</h2>
            {workshop.introduction.map((paragraph) => (
              <p className={styles.bodyCopy} key={paragraph}>
                {paragraph}
              </p>
            ))}
          </section>

          {workshop.sections.map((section) => (
            <section
              key={section.heading}
              className={`${styles.section} ${styles.sectionBox}`}
              data-motion-reveal data-forge-glaze="true"
            >
              <h2>{section.heading}</h2>
              <ul className={styles.list}>
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ))}

          {workshop.highlight && (
            <section className={`${styles.section} ${styles.sectionBox}`} data-motion-reveal data-forge-glaze="true">
              <h2>{workshop.highlight.heading}</h2>
              <p className={styles.bodyCopy}>{workshop.highlight.text}</p>
            </section>
          )}

          <section className={`${styles.section} ${styles.sectionBox}`} data-motion-reveal data-forge-glaze="true">
            <h2>Who should attend</h2>
            <p className={styles.bodyCopy}>{workshop.audience}</p>
            {workshop.outcome && <p className={styles.bodyCopy}>{workshop.outcome}</p>}
            {workshop.disclaimer && <p className={styles.bodyCopy}>{workshop.disclaimer}</p>}
          </section>
        </div>
      </div>
    </EventDetailsStage>
  );
}
