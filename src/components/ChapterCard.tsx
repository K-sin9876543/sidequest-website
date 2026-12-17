import Link from "next/link";
import type { Chapter } from "@/types";

const STATUS_LABEL: Record<Chapter["status"], string> = {
  active: "Active",
  launching: "Launching",
  "coming-soon": "Coming Soon",
};

const STATUS_CLASSES: Record<Chapter["status"], string> = {
  active: "bg-sq-green/20 text-sq-green",
  launching: "bg-sq-blue/20 text-sq-blue",
  "coming-soon": "bg-white/10 text-sq-silver",
};

export default function ChapterCard({ chapter }: { chapter: Chapter }) {
  return (
    <Link
      href={`/chapters/${chapter.slug}`}
      className="group block rounded-2xl border border-white/10 bg-sq-charcoal p-6 transition hover:-translate-y-1 hover:border-white/30"
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-display text-xl text-sq-white">{chapter.school}</h3>
        <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${STATUS_CLASSES[chapter.status]}`}>
          {STATUS_LABEL[chapter.status]}
        </span>
      </div>
      <p className="mt-3 text-sm text-sq-silver">{chapter.description}</p>
      <span className="mt-4 inline-block text-sm font-semibold text-sq-blue transition group-hover:translate-x-1">
        {chapter.slug === "ucr" ? "View chapter and members" : "View chapter"}
      </span>
    </Link>
  );
}
