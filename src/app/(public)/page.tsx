import { getAllEvents } from "@/features/events/api/events";
import HomePage from "@/features/home/components/HomePage";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata("Home", "Explore E-Summit at IIIT Nagpur.", "/");

export default async function Page() {
  const events = await getAllEvents();
  return <HomePage eventCount={events.length} />;
}
