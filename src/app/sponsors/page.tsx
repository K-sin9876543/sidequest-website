import CtaButton from "@/components/CtaButton";
import SectionHeading from "@/components/SectionHeading";
import { sponsorPackages } from "@/data/sponsors";

export const metadata = { title: "Sponsors — SideQuest" };

const WHY_CARDS = [
  { title: "Direct Student Access", description: "Reach students where they actually show up." },
  { title: "Campus Network", description: "Grow across multiple universities." },
  {
    title: "Event Visibility",
    description: "Logo placement on flyers, wristbands, banners, social posts, and website.",
  },
  { title: "Content", description: "Get photo/video content from real campus events." },
];

export default function SponsorsPage() {
  return (
    <div className="px-4 py-16">
      <div className="mx-auto max-w-5xl text-center">
        <SectionHeading
          title="Partner With SideQuest"
          subtitle="Reach college students through live events, campus ambassadors, and social media campaigns."
        />
      </div>

      <div className="mx-auto mt-16 max-w-6xl">
        <SectionHeading title="Why Sponsor SideQuest" />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CARDS.map((card) => (
            <div key={card.title} className="rounded-2xl border border-white/10 bg-sq-charcoal p-6">
              <h3 className="font-display text-lg text-sq-white">{card.title}</h3>
              <p className="mt-2 text-sm text-sq-silver">{card.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-20 max-w-6xl">
        <SectionHeading title="Sponsor Packages" />
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {sponsorPackages.map((pkg) => (
            <div key={pkg.name} className="rounded-2xl border border-white/10 bg-sq-charcoal p-6">
              <h3 className="font-display text-xl text-sq-white">{pkg.name}</h3>
              <ul className="mt-4 space-y-2 text-sm text-sq-silver">
                {pkg.perks.map((perk) => (
                  <li key={perk} className="flex gap-2">
                    <span className="text-sq-blue">•</span>
                    {perk}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <CtaButton href="/contact">Request Sponsor Deck</CtaButton>
        </div>
      </div>
    </div>
  );
}
