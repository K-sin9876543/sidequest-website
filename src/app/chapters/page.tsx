import ChapterCard from "@/components/ChapterCard";
import SectionHeading from "@/components/SectionHeading";
import SimpleForm from "@/components/forms/SimpleForm";
import { submitChapterApplication } from "@/app/actions/forms";
import { chapters } from "@/data/chapters";

const CHAPTER_RESPONSIBILITIES = [
  "Event promotion",
  "Ticket sales",
  "Campus partnerships",
  "Venue outreach",
  "Ambassador teams",
  "DJ/artist connections",
  "Safety planning",
  "Social media content",
  "Fundraisers",
  "Brand partnerships",
];

export default function ChaptersPage() {
  return (
    <div className="px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          title="SideQuest Chapters"
          subtitle="Student-led teams bringing SideQuest events to campuses across California."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {chapters.map((chapter) => (
            <ChapterCard key={chapter.slug} chapter={chapter} />
          ))}
        </div>
      </div>

      <div className="mx-auto mt-20 max-w-4xl border-t border-white/10 pt-16">
        <SectionHeading title="What Chapters Do" />
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {CHAPTER_RESPONSIBILITIES.map((item) => (
            <span key={item} className="rounded-full border border-white/10 bg-sq-charcoal px-4 py-2 text-sm text-sq-silver">
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-20 max-w-2xl border-t border-white/10 pt-16">
        <SectionHeading title="Apply to Launch a Chapter" />
        <div className="mt-10">
          <SimpleForm
            fields={[
              { name: "name", label: "Full Name", required: true },
              { name: "school", label: "School", required: true },
              { name: "year", label: "Year", type: "select", options: ["Freshman", "Sophomore", "Junior", "Senior", "Grad"] },
              { name: "instagram", label: "Instagram" },
              { name: "phone", label: "Phone", type: "tel" },
              { name: "email", label: "Email", type: "email", required: true },
              { name: "involvement", label: "Greek Life / Club Involvement" },
              { name: "experience", label: "Event Experience" },
              { name: "why", label: "Why do you want to start SideQuest?", type: "textarea" },
              { name: "team", label: "Do you have a team already?", type: "textarea" },
            ]}
            submitLabel="Apply to Launch a Chapter"
            action={submitChapterApplication}
            formName="chapter_application"
          />
        </div>
      </div>
    </div>
  );
}
