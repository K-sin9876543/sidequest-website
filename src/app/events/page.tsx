"use client";

import { useMemo, useState } from "react";
import EventCard from "@/components/EventCard";
import SectionHeading from "@/components/SectionHeading";
import { events } from "@/data/events";
import type { CampusRegion, SQEvent } from "@/types";

type FilterValue = "all" | CampusRegion | "coming-soon" | "sold-out";

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All" },
  { value: "UCR", label: "UCR" },
  { value: "Berkeley", label: "Berkeley" },
  { value: "LA", label: "LA" },
  { value: "Bay Area", label: "Bay Area" },
  { value: "coming-soon", label: "Coming Soon" },
  { value: "sold-out", label: "Sold Out" },
];

function matchesFilter(event: SQEvent, filter: FilterValue) {
  if (filter === "all") return true;
  if (filter === "coming-soon") return event.ticketStatus === "coming-soon";
  if (filter === "sold-out") return event.ticketStatus === "sold-out";
  return event.region === filter;
}

export default function EventsPage() {
  const [filter, setFilter] = useState<FilterValue>("all");

  const filtered = useMemo(() => events.filter((event) => matchesFilter(event, filter)), [filter]);

  return (
    <div className="px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          title="Upcoming Events"
          subtitle="Find your next SideQuest event, campus takeover, or welcome week party."
        />

        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              type="button"
              onClick={() => setFilter(f.value)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                filter === f.value
                  ? "bg-sq-blue text-sq-white"
                  : "bg-sq-charcoal text-sq-silver hover:text-sq-white"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((event) => (
            <EventCard key={event.slug} event={event} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="mt-12 text-center text-sq-silver">No events match that filter yet — check back soon.</p>
        )}
      </div>
    </div>
  );
}
