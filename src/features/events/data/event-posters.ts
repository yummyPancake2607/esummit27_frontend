import type { SummitEvent } from "@/features/events/types/event";

// Fraction of each supplied poster containing the logos and complete heading.
// The full artwork is retained during the opening reveal.
export const posterHeadingFractions: Record<string, number> = {
  "forge-a-thon.webp": 0.48,
  "ipl-auction.webp": 0.66,
  "pitchers.webp": 0.53,
  "merger.webp": 0.48,
  "rebranding-wars.webp": 0.66,
  "startup-street.webp": 0.60,
  "arthniti.webp": 0.65,
  "case-study.webp": 0.50,
  "ai-workshop.webp": 0.64,
  "finance-workshop.webp": 0.76,
  "agentic-ai-workshop.webp": 0.68,
  "iot-bootcamp-workshop.webp": 0.67,
};

export const fallbackPoster = {
  src: "/images/events/posters/event-fallback.webp",
  alt: "E-Summit 2027 event banner",
};

export const eventPosters: Record<string, { src: string; alt: string }> = {
  hackathon: { src: "/images/events/posters/forge-a-thon.webp", alt: "Forge-a-thon event poster" },
  "ipl-auction": { src: "/images/events/posters/ipl-auction.webp", alt: "IPL Auction event poster" },
  pitchers: { src: "/images/events/posters/pitchers.webp", alt: "Pitchers event poster" },
  merger: { src: "/images/events/posters/merger.webp", alt: "MergeX event poster" },
  "rebranding-wars": { src: "/images/events/posters/rebranding-wars.webp", alt: "Rebranding Wars event poster" },
  "startup-street": { src: "/images/events/posters/startup-street.webp", alt: "Startup Street event poster" },
  arthniti: { src: "/images/events/posters/arthniti.webp", alt: "Arthniti event poster" },
  "case-study": { src: "/images/events/posters/case-study.webp", alt: "Case Zero event poster" },
};

export function getEventPoster(event: SummitEvent) {
  const mapped = eventPosters[event.slug];
  return {
    src: event.bannerUrl ?? event.posterSrc ?? event.poster ?? mapped?.src ?? fallbackPoster.src,
    alt: event.posterAlt ?? mapped?.alt ?? `${event.title} event banner`,
  };
}

export const workshopPosters: Record<string, { src: string; alt: string }> = {
  "ai-agent": { src: "/images/events/posters/agentic-ai-workshop.webp", alt: "Hands-on Agentic AI Workshop poster" },
  finance: { src: "/images/events/posters/finance-workshop.webp", alt: "Finance and Stock Market workshop poster" },
  "ai-content": { src: "/images/events/posters/ai-workshop.webp", alt: "AI Content Creation and Monetisation workshop poster" },
  "iot-bootcamp": { src: "/images/events/posters/iot-bootcamp-workshop.webp", alt: "Build It Live: IoT Bootcamp poster" },
};
