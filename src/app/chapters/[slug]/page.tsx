import Link from "next/link";
import { notFound } from "next/navigation";
import ChapterProfile from "@/components/ChapterProfile";
import CtaButton from "@/components/CtaButton";
import { chapters, getChapterBySlug } from "@/data/chapters";

const STATUS_LABEL = {
  active: "Active",
  launching: "Launching",
  "coming-soon": "Coming Soon",
} as const;

export function generateStaticParams() {
  return chapters.map((chapter) => ({ slug: chapter.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const chapter = getChapterBySlug(slug);
  return { title: chapter ? `${chapter.school} Chapter — SideQuest` : "Chapter — SideQuest" };
}

export default async function ChapterDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const chapter = getChapterBySlug(slug);

  if (!chapter) notFound();
  if (slug === "ucr" || slug === "cpp") return <ChapterProfile chapter={chapter} />;

  return (
    <div className="px-4 py-16">
      <div className="mx-auto max-w-3xl">
        <Link href="/chapters" className="text-sm text-sq-silver hover:text-sq-white">
          ← All Chapters
        </Link>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <h1 className="font-display text-4xl text-sq-white">{chapter.school}</h1>
          <span className="rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-sq-white">
            {STATUS_LABEL[chapter.status]}
          </span>
        </div>

        <p className="mt-4 max-w-xl text-sq-silver">{chapter.description}</p>

        {chapter.status === "coming-soon" ? (
          <div className="mt-10 rounded-2xl border border-white/10 bg-sq-charcoal p-8 text-center">
            <p className="text-sq-silver">This chapter hasn&apos;t launched yet. Want to be the one who starts it?</p>
            <div className="mt-6 flex justify-center gap-4">
              <CtaButton href="/chapters#apply">Apply to Start a Chapter</CtaButton>
              <CtaButton href="/contact" variant="outline">Contact Us</CtaButton>
            </div>
          </div>
        ) : (
          <div className="mt-10 flex flex-wrap gap-4">
            <CtaButton href="/events">View Events</CtaButton>
            <CtaButton href="/join" variant="outline">Join This Chapter</CtaButton>
          </div>
        )}
      </div>
    </div>
  );
}
