import Link from "next/link";
import AnimatedLogo from "@/components/AnimatedLogo";
import CtaButton from "@/components/CtaButton";
import UpcomingQuests from "@/components/UpcomingQuests";
import SectionHeading from "@/components/SectionHeading";
import SimpleForm from "@/components/forms/SimpleForm";
import { submitEmailSignup } from "@/app/actions/forms";
import { chapters } from "@/data/chapters";

const FEATURE_BLOCKS = [
  {
    title: "Events",
    description: "College parties, club nights, welcome week events, and themed takeovers.",
  },
  {
    title: "Chapters",
    description: "Student-led SideQuest teams at different universities.",
  },
  {
    title: "Community",
    description: "Ambassadors, creators, DJs, athletes, Greek life, clubs, and student orgs.",
  },
];

const WHY_CARDS = [
  {
    title: "Campus-first promotion",
    description: "Events are marketed through real student networks.",
  },
  {
    title: "Chapter model",
    description: "Each school can have its own SideQuest team.",
  },
  {
    title: "Safer party systems",
    description: "Security, ID policy, EMT support, and clear entry standards.",
  },
  {
    title: "Scalable brand",
    description: "From UCR to Berkeley to the rest of California.",
  },
];

const STATUS_LABEL: Record<(typeof chapters)[number]["status"], string> = {
  active: "Active",
  launching: "Launching",
  "coming-soon": "Coming Soon",
};

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-white/10 px-4 pb-20 pt-16 sm:pt-24">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(59,130,255,0.15),transparent_60%)]" />
        <div className="relative mx-auto flex max-w-4xl flex-col items-center text-center">
          <AnimatedLogo />

          <h1 className="mt-8 font-display text-4xl leading-tight text-sq-white sm:text-6xl">
            Your Campus Side Quest Starts Here.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-sq-silver">
            Student-led events, chapter takeovers, and unforgettable college nights across California.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <CtaButton href="/events">View Events</CtaButton>
            <CtaButton href="/chapters" variant="outline">Start a Chapter</CtaButton>
            <CtaButton href="/join" variant="outline">Join the Team</CtaButton>
          </div>

          <p className="mt-6 text-sm text-sq-silver/70">
            Founded at UC Riverside. Expanding campus by campus.
          </p>
        </div>
      </section>

      <section className="border-b border-white/10 bg-sq-charcoal/40 px-4 py-10">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-6 text-center sm:grid-cols-4">
          {[
            { label: "Raised for charity", value: "$12K+" },
            { label: "Events hosted", value: "18+" },
            { label: "Campuses", value: "9" },
            { label: "Team members", value: "24+" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-3xl text-sq-white">{stat.value}</p>
              <p className="mt-1 text-xs uppercase tracking-wide text-sq-silver">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="upcoming-quests" className="px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeading title="Upcoming Quests" />
          <UpcomingQuests />
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <CtaButton href="/events" variant="outline">View Events</CtaButton>
            <CtaButton href="/chapters/ucr" variant="outline">Riverside Members</CtaButton>
            <CtaButton href="/chapters/cpp" variant="outline">Cal Poly Pomona</CtaButton>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-sq-charcoal/40 px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            title="More Than a Party Page."
            subtitle="SideQuest is a student-built event network creating safer, bigger, and better social experiences on college campuses. We host parties, club takeovers, welcome week events, fundraisers, and chapter-based campus events."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {FEATURE_BLOCKS.map((block) => (
              <div key={block.title} className="rounded-2xl border border-white/10 bg-sq-black p-6">
                <h3 className="font-display text-xl text-sq-white">{block.title}</h3>
                <p className="mt-2 text-sm text-sq-silver">{block.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeading title="Built by Students. Powered by Campuses." />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CARDS.map((card) => (
              <div key={card.title} className="rounded-2xl border border-white/10 bg-sq-charcoal p-6">
                <h3 className="font-display text-lg text-sq-white">{card.title}</h3>
                <p className="mt-2 text-sm text-sq-silver">{card.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-sq-charcoal/40 px-4 py-20">
        <div className="mx-auto max-w-5xl text-center">
          <SectionHeading
            title="Bring SideQuest to Your School."
            subtitle="We're looking for students who want to launch SideQuest chapters at their campus."
          />
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {chapters.map((chapter) => (
              <Link
                key={chapter.slug}
                href={`/chapters/${chapter.slug}`}
                className="rounded-full border border-white/15 bg-sq-black px-4 py-2 text-sm text-sq-silver transition hover:border-white/40 hover:text-sq-white"
              >
                {chapter.shortName} · {STATUS_LABEL[chapter.status]}
              </Link>
            ))}
          </div>
          <div className="mt-10">
            <CtaButton href="/chapters">Apply to Start a Chapter</CtaButton>
          </div>
        </div>
      </section>

      <section className="px-4 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <SectionHeading
            title="Want Free Tickets, Trips, and Access?"
            subtitle="Join the SideQuest ambassador team and help promote events at your school."
          />
          <div className="mt-8">
            <CtaButton href="/join">Join Ambassador Team</CtaButton>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-sq-charcoal/40 px-4 py-20">
        <div className="mx-auto max-w-2xl">
          <SectionHeading title="Never Miss the Next Quest." />
          <div className="mt-10">
            <SimpleForm
              fields={[
                { name: "name", label: "Name", required: true },
                { name: "school", label: "School", required: true },
                { name: "phone", label: "Phone Number", type: "tel" },
                { name: "email", label: "Email", type: "email", required: true },
                { name: "instagram", label: "Instagram Handle" },
              ]}
              submitLabel="Join the List"
              action={submitEmailSignup}
              formName="email_signup"
            />
          </div>
        </div>
      </section>
    </>
  );
}
