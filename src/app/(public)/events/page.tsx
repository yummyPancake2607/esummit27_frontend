import EventsPage from "@/features/events/components/EventsPage";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata("Events", "Browse published E-Summit events.", "/events");

export default function Page() {
  return <EventsPage />;
}
