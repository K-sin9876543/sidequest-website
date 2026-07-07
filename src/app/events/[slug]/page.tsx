import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaButton from "@/components/CtaButton";
import TicketQr from "@/components/TicketQr";
import { events, getEventBySlug } from "@/data/events";

export function generateStaticParams() {
  return events.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  return { title: event ? `${event.name} — SideQuest` : "Event — SideQuest" };
}

export default async function EventDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = getEventBySlug(slug);

  if (!event) notFound();

  return (
    <div className="px-4 py-16">
      <div className="mx-auto max-w-4xl">
        <Link href="/events" className="text-sm text-sq-silver hover:text-sq-white">
          ← Back to Events
        </Link>

        <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/10 bg-black/40">
          <Image src={event.flyerUrl} alt={event.name} fill className="object-cover" />
        </div>

        <div className="mt-8 flex flex-wrap items-start justify-between gap-6">
          <div>
            <h1 className="font-display text-4xl text-sq-white">{event.name}</h1>
            <p className="mt-2 text-sq-silver">
              {event.campus} • {event.date} • {event.time}
            </p>
            {event.venue && <p className="mt-1 text-sq-silver">{event.venue}</p>}
          </div>
          <TicketQr value={`https://sidequest.example.com/events/${event.slug}`} />
        </div>

        <p className="mt-8 max-w-2xl text-sq-silver">{event.description}</p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          {event.ticketPrice && (
            <span className="font-display text-2xl text-sq-white">{event.ticketPrice}</span>
          )}
          <CtaButton href={event.ticketUrl ?? "/contact"}>
            {event.ticketStatus === "coming-soon" ? "Notify Me" : "Buy Tickets"}
          </CtaButton>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {event.idPolicy && (
            <div className="rounded-2xl border border-white/10 bg-sq-charcoal p-6">
              <h2 className="font-display text-lg text-sq-white">ID Policy</h2>
              <p className="mt-2 text-sm text-sq-silver">{event.idPolicy}</p>
            </div>
          )}
          {event.safetyPolicy && (
            <div className="rounded-2xl border border-white/10 bg-sq-charcoal p-6">
              <h2 className="font-display text-lg text-sq-white">Safety Policy</h2>
              <p className="mt-2 text-sm text-sq-silver">{event.safetyPolicy}</p>
            </div>
          )}
          {event.refundPolicy && (
            <div className="rounded-2xl border border-white/10 bg-sq-charcoal p-6">
              <h2 className="font-display text-lg text-sq-white">Refund Policy</h2>
              <p className="mt-2 text-sm text-sq-silver">{event.refundPolicy}</p>
            </div>
          )}
        </div>

        {event.faq && event.faq.length > 0 && (
          <div className="mt-12">
            <h2 className="font-display text-2xl text-sq-white">FAQ</h2>
            <div className="mt-4 space-y-4">
              {event.faq.map((item) => (
                <div key={item.question} className="rounded-xl border border-white/10 p-4">
                  <p className="font-medium text-sq-white">{item.question}</p>
                  <p className="mt-1 text-sm text-sq-silver">{item.answer}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-12">
          <CtaButton href="/contact" variant="outline">
            Contact Us
          </CtaButton>
        </div>
      </div>
    </div>
  );
}
