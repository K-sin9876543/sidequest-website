export type TicketStatus = "presale" | "on-sale" | "sold-out" | "coming-soon" | "waitlist";

export type CampusRegion = "UCR" | "Berkeley" | "LA" | "Bay Area";

export interface SQEvent {
  slug: string;
  name: string;
  campus: string;
  region: CampusRegion;
  date: string;
  time: string;
  venue?: string;
  flyerUrl: string;
  ticketStatus: TicketStatus;
  ticketPrice?: string;
  ticketUrl?: string;
  idPolicy?: string;
  perks?: string;
  description: string;
  refundPolicy?: string;
  safetyPolicy?: string;
  faq?: { question: string; answer: string }[];
}

export type ChapterStatus = "active" | "launching" | "coming-soon";

export interface Chapter {
  slug: string;
  school: string;
  shortName: string;
  status: ChapterStatus;
  description: string;
}

export interface TeamRole {
  slug: string;
  title: string;
  summary: string;
}

export type GalleryCategory =
  | "fundraisers"
  | "community-impact"
  | "official-events"
  | "crowd-shots"
  | "recaps"
  | "campus-partnerships"
  | "chapter-team";

export interface GalleryItem {
  id: string;
  imageUrl: string;
  eventName: string;
  campus: string;
  date: string;
  category: GalleryCategory;
  credit?: string;
}

export interface SponsorPackage {
  name: string;
  perks: string[];
}
