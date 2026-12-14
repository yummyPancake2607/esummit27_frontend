import { JsonLd } from "@/components/shared/JsonLd";
import { portalEventUrl } from "@/config/portal";
import { absoluteUrl } from "@/config/site";
import type { SummitEvent } from "@/features/events/types/event";
import { eventPath } from "@/features/events/utils/event-path";

export function EventDetails({ event }: { event: SummitEvent }) {
  const portalHref = portalEventUrl();

  return (
    <article className="space-y-4">
      <h1>{event.title}</h1>
      <p>{event.description}</p>
      {event.startDate && <time dateTime={event.startDate}>{event.startDate}</time>}
      {event.venue && <p>{event.venue}</p>}
      {portalHref && (
        <p className="pt-2">
          <a href={portalHref}>Register &amp; checkout in the Event Portal &rarr;</a>
        </p>
      )}
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Event",
        name: event.title,
        description: event.description,
        url: absoluteUrl(eventPath(event.slug)),
        startDate: event.startDate,
        location: event.venue ? { "@type": "Place", name: event.venue } : undefined,
      }} />
    </article>
  );
}
