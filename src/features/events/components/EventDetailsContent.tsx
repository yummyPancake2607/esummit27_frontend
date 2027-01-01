import Link from "next/link";
import { ArrowUpRight, CalendarDays, MapPin } from "lucide-react";
import type { SummitEvent } from "@/features/events/types/event";
import { EventRegistration } from "./EventRegistration";
import styles from "./EventEditorial.module.css";

function extractEventDate(timing?: string, startDate?: string): string | undefined {
  if (!timing) return startDate;
  const parts = timing
    .split(/\r?\n/)
    .map((line) => line.split(/\s*[–—-]\s*/)[0]?.trim())
    .filter(Boolean);
  const unique = Array.from(new Set(parts));
  if (unique.length === 0) return startDate;
  const joined = unique.join(" & ");
  return /\b20\d{2}\b/.test(joined) ? joined : `${joined} 2027`;
}

export function EventDetailsContent({ event, bayLabel }: { event: SummitEvent; bayLabel: string }) {
  const prize = event.prizePool?.total !== "TBA" ? event.prizePool : undefined;
  const fee = event.highlights?.find((item) => /fee/i.test(item.label))?.value;
  const dateOnly = extractEventDate(event.timing, event.startDate);
  const regHref = event.unstopUrl ?? event.registrationUrl;
  const external = Boolean(regHref && /^https?:\/\//i.test(regHref));

  return <div className={`${styles.surface} ${styles.steelCutCards}`}>
    <div className={styles.detailGrid}>
      <div className={styles.mainColumn} data-forge-reveal="" data-forge-dir="left" data-forge-glaze="true">
        <header className={styles.intro}>
          <span className={styles.eyebrow}>{bayLabel} / E-SUMMIT ’27</span>
          <h1>{event.title}</h1>
          <p>{event.description}</p>
        </header>

        <div className={styles.leftActions}>
          <div className={styles.leftMeta}>
            {dateOnly && <span className={styles.infoTablet}><CalendarDays size={14} aria-hidden="true" />{dateOnly}</span>}
            {event.venue && <span className={styles.infoTablet}><MapPin size={14} aria-hidden="true" />{event.venue}</span>}
            {event.duration && <span className={styles.infoTablet}>Duration: {event.duration}</span>}
            {event.deadline && !/^(TBA|To be decided)$/i.test(event.deadline) && (
              <span className={styles.infoTablet}>Deadline: {event.deadline}</span>
            )}
          </div>
          <Link
            href={regHref || "/register"}
            className={styles.primary}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
          >
            {regHref ? "Register now" : "Registration updates"}<ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>

        <section className={`${styles.section} ${styles.sectionBox} ${styles.prizesInline}`} data-motion-reveal data-forge-glaze="true">
          <div className={styles.sectionHeading}>
            <h2>Key overview</h2>
            <span>ESSENTIALS</span>
          </div>
          <div className={styles.prizes}>
            <div data-forge-surface>
              <span>Eligibility</span>
              <strong>{event.eligibility ?? "College students"}</strong>
            </div>
            <div data-forge-surface>
              <span>Team size</span>
              <strong>{event.teamSize ?? "TBA"}</strong>
            </div>
            <div data-forge-surface>
              <span>Prize pool</span>
              <strong>{prize?.total ?? "TBA"}</strong>
              {prize?.note && <p>{prize.note}</p>}
            </div>
            <div data-forge-surface>
              <span>Participation fee</span>
              <strong>{fee ?? "TBA"}</strong>
            </div>
          </div>
        </section>
      </div>
      <div id="event-registration" className={styles.registrationColumn} data-forge-reveal="" data-forge-dir="right" data-forge-glaze="true"><EventRegistration facts={[
        { label: 'Event date', value: dateOnly },
        { label: 'Venue', value: event.venue },
        { label: 'Duration', value: event.duration },
        { label: 'Team size', value: event.teamSize },
        { label: 'Registration fee', value: fee },
      ]} contacts={event.organizers} /></div>
    </div>
    <div className={styles.sectionsGrid}>
      {event.timeline.length > 0 && <section className={`${styles.section} ${styles.sectionBox}`} data-motion-reveal data-forge-glaze="true"><div className={styles.sectionHeading}><h2>How it unfolds</h2><span>EVENT FORMAT</span></div><ol className={styles.timeline}>{event.timeline.map((item, index) => <li key={item.title}><span className={styles.step}>STAGE {String(index + 1).padStart(2, '0')}</span><div><h3>{item.title}</h3><p>{item.description}</p></div></li>)}</ol></section>}
      {event.details?.map((section) => <section className={`${styles.section} ${styles.sectionBox}`} key={section.title} data-motion-reveal data-forge-glaze="true"><h2>{section.title}</h2><ul className={styles.list}>{section.points.map((point) => <li key={point}>{point}</li>)}</ul></section>)}
      {!!event.rules?.length && <section className={`${styles.section} ${styles.sectionBox}`} data-motion-reveal data-forge-glaze="true"><h2>Guidelines & eligibility</h2><ul className={styles.list}>{event.rules.map((rule) => <li key={rule}>{rule}</li>)}</ul></section>}
    </div>
  </div>;
}
