import Link from "next/link";

// Homepage announcements only. These plans do not open ticket sales.
const quests = [
  {
    art: "peaks",
    color: "#52decb",
    headline: "RUSH WEEK",
    status: "Coming Soon",
    title: "SideQuest Rush Week",
    dates: "Jan 18–22, 2027",
    info: "Meet the Riverside team and find your place in event planning, media or campus partnerships.",
  },
  {
    art: "rugby",
    color: "#c1e669",
    headline: "RUGBY",
    status: "Tentative",
    title: "SideQuest × Rugby",
    dates: "Sat, Feb 6, 2027",
    info: "UCR Rugby and SideQuest are planning a February get-together. Time and location to come.",
  },
  {
    art: "jersey",
    color: "#83abff",
    headline: "RUGBY",
    status: "Tentative",
    title: "SideQuest × Rugby",
    dates: "Sat, Mar 6, 2027",
    info: "We’re teaming up with UCR Rugby again in March. Check back for the game day schedule.",
  },
] as const;

type Quest = (typeof quests)[number];

function Artwork({ art }: Pick<Quest, "art">) {
  switch (art) {
    case "peaks":
      return (
        <>
          <circle cx="47" cy="-46" r="21" fill="#fff6de" />
          <path d="M-99 52L-43 -31L-12 9L21 -56L99 52Z" fill="currentColor" />
          <path d="M-89 48L-43 -26L-41 6L-24 3L-47 51ZM-28 49L21 -52L14 -13L37 2L15 -2L4 37L24 22L45 50Z" stroke="none" />
          <path d="M-69 65H68" />
        </>
      );
    case "jersey":
      return (
        <g transform="rotate(11)">
          <path d="M-27 -62Q0 -50 27 -62L70 -45L95 -4L61 14L45 -9V67H-45V-9L-61 14L-95 -4L-70 -45Z" fill="#fff6de" />
          <path d="M-45 -23H45V3H-45ZM-45 39H45V52H-45Z" stroke="none" />
          <path d="M-27 -61Q0 -31 27 -61L14 -33L0 -39L-14 -33ZM-63 -35L-85 -22M63 -35L85 -22" fill="currentColor" />
          <text y="31" textAnchor="middle" stroke="none" className="font-display" fontSize="31">06</text>
        </g>
      );
    case "rugby":
      return (
        <g transform="rotate(-31)">
          <ellipse rx="90" ry="50" fill="#fff6de" />
          <path d="M-89 1Q-45 -55 6 -42Q61 -36 89 1Q66 50 0 50Q-76 47-89 1" fill="currentColor" />
          <path d="M-90 0Q0 -29 90 0M-57 -36Q-80 2-58 36M57 -36Q80 2 58 36" fill="none" />
          {[-24,-12,0,12,24].map(x => <path key={x} d={`M${x} -21v15`} strokeWidth="4" />)}
        </g>
      );
  }
}

function Poster({ quest }: { quest: Quest }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 400 300" className="block w-full" style={{ color: quest.color }}>
      <rect width="400" height="300" fill="currentColor" />
      <g fill="none" stroke="#080810" strokeWidth="1.4" opacity=".24">
        {Array.from({ length: 13 }, (_, i) => (
          <ellipse key={i} cx="200" cy="126" rx={118 + i * 15} ry={80 + i * 10} transform="rotate(-19 200 126)" />
        ))}
      </g>
      <g transform="translate(200 124)" stroke="#090910" fill="#090910" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round">
        <Artwork art={quest.art} />
      </g>
      <g fill="#090910" className="font-display">
        <text x="383" y="32" textAnchor="end" fontSize="16">SideQuest</text>
        <text x="200" y="250" textAnchor="middle" fontSize="52" letterSpacing="-1.6">
          {quest.headline}
        </text>
        <path d="M20 264H380" stroke="#090910" strokeWidth="2" />
        <text x="20" y="286" fontSize="13" letterSpacing="2">UC RIVERSIDE</text>
        <text x="380" y="286" textAnchor="end" fontSize="13" letterSpacing="2">{quest.dates.replace("Sat, ", "").toUpperCase()}</text>
      </g>
    </svg>
  );
}

export default function UpcomingQuests() {
  return (
    <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {quests.map(quest => (
        <article key={quest.art} className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-sq-charcoal">
          <div className="relative">
            <Poster quest={quest} />
            <span className="absolute left-3 top-3 rounded-full bg-black/85 px-3 py-1 text-xs font-semibold text-sq-white">
              {quest.status}
            </span>
          </div>
          <div className="flex flex-1 flex-col p-5">
            <h3 className="font-display text-xl text-sq-white">{quest.title}</h3>
            <p className="mt-1 text-sm text-sq-silver">UC Riverside</p>
            <p className="mt-2 text-sm text-sq-white">{quest.dates}</p>
            <p className="mt-2 mb-5 text-sm leading-relaxed text-sq-silver">{quest.info}</p>
            <Link
              href="/contact"
              aria-label={`Notify me about ${quest.title} on ${quest.dates}`}
              className="mt-auto inline-flex min-h-11 items-center self-start rounded-full border border-sq-blue/40 px-5 py-2 text-sm font-semibold text-sq-blue transition hover:border-sq-blue hover:bg-sq-blue/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sq-blue"
            >
              Notify Me
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
