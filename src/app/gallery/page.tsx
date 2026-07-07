"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import CtaButton from "@/components/CtaButton";
import SectionHeading from "@/components/SectionHeading";
import { galleryCategories, galleryItems } from "@/data/gallery";
import type { GalleryCategory } from "@/types";

export default function GalleryPage() {
  const [category, setCategory] = useState<GalleryCategory | "all">("all");

  const filtered = useMemo(
    () => galleryItems.filter((item) => category === "all" || item.category === category),
    [category]
  );

  const activeDescription = galleryCategories.find((c) => c.value === category)?.description;

  return (
    <div className="px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          title="Gallery"
          subtitle="Fundraisers, community impact, and official SideQuest events — proof we're more than a party page."
        />

        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {galleryCategories.map((c) => (
            <button
              key={c.value}
              type="button"
              onClick={() => setCategory(c.value)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                category === c.value ? "bg-sq-blue text-sq-white" : "bg-sq-charcoal text-sq-silver hover:text-sq-white"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {activeDescription && (
          <p className="mt-4 text-center text-sm text-sq-silver">{activeDescription}</p>
        )}

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {filtered.map((item) => (
            <figure
              key={item.id}
              className="group relative overflow-hidden rounded-xl border border-white/10 bg-sq-charcoal"
            >
              <div className="relative aspect-square w-full">
                <Image src={item.imageUrl} alt={item.eventName} fill className="object-cover transition group-hover:scale-105" />
              </div>
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3 text-xs text-sq-white opacity-0 transition group-hover:opacity-100">
                <p className="font-semibold">{item.eventName}</p>
                <p className="text-sq-silver">{item.campus} • {item.date}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="mt-12 text-center text-sq-silver">No items in this category yet.</p>
        )}

        <div className="mt-16 text-center">
          <p className="text-sq-silver">Want to be at the next one?</p>
          <div className="mt-4">
            <CtaButton href="/events">View Events</CtaButton>
          </div>
        </div>
      </div>
    </div>
  );
}
