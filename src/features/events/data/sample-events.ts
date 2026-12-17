import type { SummitEvent } from "@/features/events/types/event";

// Development fixtures. Replace with approved programme content before launch.
export const sampleEvents: SummitEvent[] = [
  {
    slug: "sample-workshop",
    title: "Sample workshop",
    description: "A demonstration record for a workshop detail page.",
    status: "published", timeline: [], registrationUrl: null, asset: "/images/events/container-workshops.png", color: "purple",
  },
  {
    slug: "sample-panel",
    title: "Sample panel",
    description: "A demonstration record for a panel discussion detail page.",
    status: "published", timeline: [], registrationUrl: null, asset: "/images/events/container-workshops.png", color: "purple",
  },
  {
    slug: "sample-draft",
    title: "Sample draft",
    description: "An unpublished fixture used to verify publication filtering.",
    status: "draft", timeline: [], registrationUrl: null, asset: "/images/events/container-workshops.png", color: "purple",
  },
];

