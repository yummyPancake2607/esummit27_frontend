import { cache } from "react";
import { mockEvents } from "@/features/events/data/events-experience";
import type { SummitEvent } from "@/features/events/types/event";

// Replace this loader with the backend/admin API; both /events, /events/[slug], and sitemap use it.
export const getEvents = cache(async (): Promise<SummitEvent[]> => {
  return mockEvents.filter((event) => event.status === "published");
});

export const getAllEvents = getEvents;

export async function getEventBySlug(slug: string): Promise<SummitEvent | undefined> {
  return (await getEvents()).find((event) => event.slug === slug);
}
