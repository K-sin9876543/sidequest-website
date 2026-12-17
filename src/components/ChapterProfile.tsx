import Link from "next/link";
import CtaButton from "@/components/CtaButton";
import { founders, riversideMembers } from "@/data/chapterMembers";
import type { Chapter } from "@/types";

function CampusScene({ riverside }: { riverside: boolean }) {
  return (
    <svg viewBox="0 0 500 215" className="pointer-events-none absolute bottom-0 right-0 h-full w-auto" aria-hidden="true">
      <circle cx="387" cy="87" r="45" fill={riverside ? "#ffd178" : "#ffdc83"} />
      <path d="M0 158 105 122 183 160 290 96 307 111 362 86 419 125 500 88V215H0Z" fill="currentColor" opacity=".42" />
      <path d="M0 201 169 173 239 133 326 157 401 126 471 149 500 141V215H0Z" fill="currentColor" />
      <path d="M0 186Q228 155 333 173T500 162V215H0Z" fill="#071321" opacity=".74" />
      {riverside ? (
        <g fill="#081326">
          <path d="M329 199V40H365V199H356V159H338V199Z" />
          <path d="M324 37H370V44H324Z" />
          {[336, 343, 350, 357].map(x => (
            <path key={x} d={`M${x} 49v34m0 7v58`} stroke="currentColor" strokeWidth="3" />
          ))}
          <path d="M388 183Q421 149 500 177V215H214V196Z" />
        </g>
      ) : (
        <g stroke="#0a2221" fill="none" strokeWidth="5">
          <path d="M282 215V164L333 131L384 164V215ZM247 185V162L282 145L298 157M414 190L427 82L443 190M420 143L443 172M438 143L416 172" fill="#0a2221" />
          <path d="M269 169L333 127L397 169" strokeWidth="9" />
          <circle cx="427" cy="82" r="6" fill="#0a2221" />
          {Array.from({length: 12}, (_, i) => (
            <path key={i} transform={`rotate(${i * 30} 427 82)`} stroke="none" fill="#0a2221" d="M425 78L419 50H430L428 78Z" />
          ))}
          <path d="M274 183Q372 156 500 172V215H274Z" fill="#0a2221" />
          <path d="M319 149H347V157H319Z" stroke="none" fill="#ffdc83" />
        </g>
      )}
      <path d="M0 204Q210 168 383 194L500 170V215H0Z" fill="#080e17" />
    </svg>
  );
}

function Members({ title, people }: { title: string; people: {name: string; role: string}[] }) {
  return (
    <section className="mt-9">
      <h2 className="font-display text-2xl text-sq-white">{title}</h2>
      <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
        {people.map(({name, role}) => (
          <li key={name} className="flex items-center gap-4 border-t border-white/15 py-4">
            <span aria-hidden="true" className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#14223d] font-display text-lg text-[#93baff]">
              {name.split(" ").map(word => word[0]).join("")}
            </span>
            <div>
              <p className="font-semibold text-sq-white">{name}</p>
              <p className="text-sm text-sq-silver">{role}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function ChapterProfile({ chapter }: { chapter: Chapter }) {
  const riverside = chapter.slug === "ucr";
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <div className="flex flex-wrap justify-between gap-3 text-sm font-semibold text-sq-silver">
        <Link href="/chapters" className="hover:text-white">All Chapters</Link>
        <Link href={riverside ? "/chapters/cpp" : "/chapters/ucr"} className="hover:text-white">
          {riverside ? "Cal Poly Pomona" : "UC Riverside"}
        </Link>
      </div>
      <div className={`relative mt-5 flex min-h-48 items-center overflow-hidden rounded-2xl border border-white/10 p-6 sm:p-9 ${riverside ? "bg-[#558bff] text-[#2247ba]" : "bg-[#5acc9e] text-[#197e66]"}`}>
        <CampusScene riverside={riverside} />
        <div className="absolute inset-0 bg-gradient-to-r from-[#081020] via-[#081020]/60 to-transparent sm:via-[#081020]/20" />
        <div className="relative text-white">
          <p className="text-sm font-semibold uppercase tracking-[0.14em]">
            {riverside ? "Founding chapter" : "Chapter launch"}
          </p>
          <h1 className="mt-2 max-w-48 font-display text-4xl leading-tight sm:max-w-none sm:text-5xl">{chapter.school}</h1>
          <p className="mt-3 text-sm font-semibold">{riverside ? "Active since 2025" : "Team forming"}</p>
        </div>
      </div>
      <p className="mt-6 max-w-3xl text-base leading-relaxed text-[#d1d3dc]">{chapter.description}</p>
      {riverside ? (
        <>
          <Members title="Featured members" people={riversideMembers} />
          <Members title="SideQuest founders" people={founders} />
        </>
      ) : (
        <section className="mt-8 border-y border-white/15 py-7">
          <h2 className="font-display text-2xl text-sq-white">Join the founding team</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-sq-silver">
            Help Scott plan the first campus meetup, introduce a student club or design the launch flyer.
            Choose an area you’d like to work on and list Cal Poly Pomona on the team application.
          </p>
          <p className="mt-4 text-sm font-semibold text-[#8ae8c4]">First event date to be announced</p>
        </section>
      )}
      <div className="mt-8 flex flex-wrap gap-3">
        <CtaButton href="/join" className="bg-[#2459be]">{riverside ? "Join the Riverside team" : "Join the Pomona team"}</CtaButton>
        <CtaButton href={riverside ? "/#upcoming-quests" : "/contact"} variant="outline">
          {riverside ? "Upcoming Quests" : "Contact SideQuest"}
        </CtaButton>
      </div>
    </div>
  );
}
