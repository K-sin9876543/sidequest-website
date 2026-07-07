import Image from "next/image";
import Link from "next/link";
import type { SQEvent } from "@/types";

const STATUS_LABEL: Record<SQEvent["ticketStatus"], string> = {
  presale: "Presale",
  "on-sale": "On Sale",
  "sold-out": "Sold Out",
  "coming-soon": "Coming Soon",
  waitlist: "Waitlist Open",
};

const STATUS_BUTTON: Record<SQEvent["ticketStatus"], string> = {
  presale: "Buy Tickets",
  "on-sale": "Buy Tickets",
  "sold-out": "Join Waitlist",
  "coming-soon": "Notify Me",
  waitlist: "Join Waitlist",
};

export default function EventCard({ event }: { event: SQEvent }) {
  return (
    <Link
      href={`/events/${event.slug}`}
      className="group block overflow-hidden rounded-2xl border border-white/10 bg-sq-charcoal transition hover:-translate-y-1 hover:border-white/30"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-black/40">
        <Image
          src={event.flyerUrl}
          alt={event.name}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-black/70 px-3 py-1 text-xs font-semibold text-sq-white backdrop-blur">
          {STATUS_LABEL[event.ticketStatus]}
        </span>
      </div>
      <div className="p-5">
        <h3 className="font-display text-xl text-sq-white">{event.name}</h3>
        <p className="mt-1 text-sm text-sq-silver">{event.campus}</p>
        <p className="mt-2 text-sm text-sq-silver">
          {event.date} • {event.time}
        </p>
        {event.perks && <p className="mt-1 text-sm text-sq-blue">{event.perks}</p>}
        <span className="mt-4 inline-flex items-center justify-center rounded-full bg-sq-blue px-5 py-2 text-sm font-semibold text-sq-white transition group-hover:opacity-90">
          {STATUS_BUTTON[event.ticketStatus]}
        </span>
      </div>
    </Link>
  );
}
