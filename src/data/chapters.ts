import type { Chapter } from "@/types";

export const chapters: Chapter[] = [
  {
    slug: "ucr",
    school: "UC Riverside",
    shortName: "UCR",
    status: "active",
    description: "The original SideQuest chapter — where it all started.",
  },
  {
    slug: "berkeley",
    school: "UC Berkeley",
    shortName: "Berkeley",
    status: "launching",
    description: "Welcome Week launch and campus team formation.",
  },
  { slug: "ucla", school: "UCLA", shortName: "UCLA", status: "coming-soon", description: "Coming soon." },
  { slug: "usc", school: "USC", shortName: "USC", status: "coming-soon", description: "Coming soon." },
  { slug: "ucsd", school: "UC San Diego", shortName: "UCSD", status: "coming-soon", description: "Coming soon." },
  { slug: "ucsb", school: "UC Santa Barbara", shortName: "UCSB", status: "coming-soon", description: "Coming soon." },
  { slug: "sdsu", school: "San Diego State", shortName: "SDSU", status: "coming-soon", description: "Coming soon." },
  { slug: "csun", school: "Cal State Northridge", shortName: "CSUN", status: "coming-soon", description: "Coming soon." },
  {
    slug: "csuf",
    school: "Cal State Fullerton",
    shortName: "Cal State Fullerton",
    status: "coming-soon",
    description: "Coming soon.",
  },
];

export function getChapterBySlug(slug: string) {
  return chapters.find((c) => c.slug === slug);
}
