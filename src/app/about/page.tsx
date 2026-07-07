import SectionHeading from "@/components/SectionHeading";

export const metadata = { title: "About — SideQuest" };

const VALUES = [
  "Safer events",
  "Real student community",
  "Strong campus teams",
  "Better promotion",
  "Bigger experiences",
  "Creative event culture",
  "Chapter-based growth",
];

export default function AboutPage() {
  return (
    <div className="px-4 py-16">
      <div className="mx-auto max-w-3xl">
        <SectionHeading title="About SideQuest" align="left" />

        <p className="mt-6 text-sq-silver">
          SideQuest started at UC Riverside as a student-led event brand built to create better college
          social experiences. The goal is to bring together students, clubs, DJs, creators, Greek life, and
          campus communities through organized events and chapter-based expansion.
        </p>
        <p className="mt-4 text-sq-silver">
          SideQuest is designed to grow campus by campus, starting with UCR and expanding to schools like
          Berkeley, UCLA, USC, UCSD, SDSU, UCSB, CSUN, and Cal State Fullerton.
        </p>

        <div className="mt-12 rounded-2xl border border-white/10 bg-sq-charcoal p-8">
          <h2 className="font-display text-2xl text-sq-white">Mission</h2>
          <p className="mt-2 text-sq-silver">To build the next student-led college event network.</p>
        </div>

        <div className="mt-12">
          <h2 className="font-display text-2xl text-sq-white">Values</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {VALUES.map((value) => (
              <span key={value} className="rounded-full border border-white/10 px-4 py-2 text-sm text-sq-silver">
                {value}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
