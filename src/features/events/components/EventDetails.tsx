import { Anybody, Cuprum, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import { JsonLd } from "@/components/shared/JsonLd";
import { absoluteUrl } from "@/config/site";
import { getEvents } from "@/features/events/api/events";
import type { SummitEvent } from "@/features/events/types/event";
import { eventPath } from "@/features/events/utils/event-path";
import { EventDetailsContent } from "./EventDetailsContent";
import { EventDetailsStage } from "./EventDetailsStage";
import EventsPage from "./EventsPage";
import styles from "./EventDetails.module.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-event-display",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-event-body",
  display: "swap",
});

// Preserves the dimmed /events scene background's original typography.
const anybody = Anybody({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-events",
  display: "swap",
});

const cuprum = Cuprum({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-events-caption",
  display: "swap",
});

export async function EventDetails({ event }: { event: SummitEvent }) {
  const events = await getEvents();
  const bayIndex = Math.max(
    1,
    events.findIndex((item) => item.slug === event.slug) + 1
  );
  const bayLabel = `BAY ${String(bayIndex).padStart(2, "0")} // ACTIVE`;
  const detailFontClasses = `${spaceGrotesk.variable} ${plusJakartaSans.variable}`;
  const bgFontClasses = `${anybody.variable} ${cuprum.variable}`;

  return (
    <article className={`${styles.page} ${plusJakartaSans.className} ${detailFontClasses}`}>
      <div className={styles.background} inert aria-hidden="true">
        <EventsPage events={events} className={bgFontClasses} animateEntrance={false} />
      </div>
      <div className={styles.shade} aria-hidden="true" />

      <EventDetailsStage asset={event.asset}>
        <EventDetailsContent event={event} bayLabel={bayLabel} />
      </EventDetailsStage>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Event",
          name: event.title,
          description: event.description,
          url: absoluteUrl(eventPath(event.slug)),
          startDate: event.startDate,
          location: event.venue ? { "@type": "Place", name: event.venue } : undefined,
        }}
      />
    </article>
  );
}
