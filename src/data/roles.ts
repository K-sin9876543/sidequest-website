import type { TeamRole } from "@/types";

export const roles: TeamRole[] = [
  {
    slug: "ambassador",
    title: "Campus Ambassador",
    summary: "Promote events, sell tickets, repost flyers, bring groups, and grow your school's chapter.",
  },
  {
    slug: "chapter-lead",
    title: "Chapter Lead",
    summary: "Run SideQuest at your university and manage events, team members, and partnerships.",
  },
  {
    slug: "social-media",
    title: "Social Media Team",
    summary: "Create reels, TikToks, graphics, captions, and event recaps.",
  },
  { slug: "dj", title: "DJ / Performer", summary: "Apply to perform at SideQuest events." },
  {
    slug: "photographer",
    title: "Photographer / Videographer",
    summary: "Shoot events, recap videos, and social content.",
  },
  {
    slug: "event-staff",
    title: "Safety / Event Staff",
    summary: "Help with check-in, wristbands, crowd flow, and event safety.",
  },
  {
    slug: "partnerships",
    title: "Brand Partnerships",
    summary: "Help connect SideQuest with sponsors, local businesses, clubs, and student orgs.",
  },
];
