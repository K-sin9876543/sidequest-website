import type { SQEvent } from "@/types";

export const events: SQEvent[] = [
  {
    slug: "summer-kickoff-ucr",
    name: "UCR Summer Kickoff",
    campus: "UC Riverside",
    region: "UCR",
    date: "Saturday, Jul 11",
    time: "10:00 PM",
    venue: "Announced after RSVP",
    flyerUrl: "/images/flyer-placeholder-1.svg",
    ticketStatus: "presale",
    ticketPrice: "$15",
    ticketUrl: "#",
    idPolicy:
      "Guys need a 4-year university ID. Girls need a 4-year university ID or 18+ government ID.",
    perks: "Free drinks till 11:30 PM.",
    description:
      "SideQuest kicks off the summer at UCR with our biggest campus takeover of the season — music, lights, and the whole crew.",
    refundPolicy: "All ticket sales are final. No refunds, transfers allowed up to 24 hours before doors.",
    safetyPolicy: "ID check and bag check at entry. EMT on site. Wristband required to re-enter.",
    faq: [
      { question: "What should I bring?", answer: "Valid ID and your ticket QR code." },
      { question: "Is there parking?", answer: "Venue details and parking info are sent after RSVP." },
    ],
  },
  {
    slug: "berkeley-welcome-week",
    name: "Berkeley Welcome Week",
    campus: "UC Berkeley",
    region: "Berkeley",
    date: "TBA",
    time: "TBA",
    flyerUrl: "/images/flyer-placeholder-2.svg",
    ticketStatus: "coming-soon",
    description: "SideQuest Berkeley's launch event during welcome week — the start of a new chapter.",
  },
  {
    slug: "sidequest-takeover",
    name: "SideQuest Takeover",
    campus: "UC Riverside",
    region: "UCR",
    date: "TBA",
    time: "TBA",
    flyerUrl: "/images/flyer-placeholder-3.svg",
    ticketStatus: "coming-soon",
    description: "Artist announcement coming soon. Get notified the moment lineup drops.",
  },
];

export function getEventBySlug(slug: string) {
  return events.find((e) => e.slug === slug);
}
