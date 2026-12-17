export interface EventTimelineItem {
  title: string;
  description: string;
}

export interface EventPrizePool {
  total: string;
  first?: string;
  second?: string;
  third?: string;
}

export interface EventOrganizer {
  name: string;
  role: string;
  contact: string;
}

export interface SummitEvent {
  slug: string;
  title: string;
  subtitle?: string;
  description: string;
  timeline: EventTimelineItem[];
  rules?: string[];
  prizePool?: EventPrizePool;
  organizers?: EventOrganizer[];
  poster?: string;
  registrationUrl: string | null;
  unstopUrl?: string | null;
  deadline?: string;
  teamSize?: string;
  asset: string;
  color: string;
  status: "draft" | "published";
  startDate?: string;
  venue?: string;
}
