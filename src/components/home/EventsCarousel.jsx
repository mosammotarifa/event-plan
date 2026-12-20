"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  CalendarDays,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const EventsCarousel = ({ events }) => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === "left" ? -340 : 340,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="bg-[#FAF8F6] py-14 md:py-16">
      <div className="mx-auto max-w-6xl px-4">
        {/* Heading */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#722F52]">
              Our Portfolio
            </p>

            <h2 className="text-2xl font-bold text-[#29252B] sm:text-3xl">
              Events We&apos;ve <span className="text-[#722F52]">Created</span>
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Explore our successfully completed celebrations.
            </p>
          </div>

          {/* Navigation Arrows */}
          <div className="flex gap-2.5">
            <button
              onClick={() => scroll("left")}
              aria-label="Previous events"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#722F52]/40 text-[#722F52] transition hover:bg-[#722F52] hover:text-white"
            >
              <ChevronLeft size={18} />
            </button>

            <button
              onClick={() => scroll("right")}
              aria-label="Next events"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#722F52] text-white transition hover:bg-[#542039]"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Carousel */}
        {events.length === 0 ? (
          <p className="py-10 text-center text-sm text-gray-500">
            No completed events to display right now.
          </p>
        ) : (
          <div
            ref={scrollRef}
            className="scrollbar-hide flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-3"
          >
            {events.map((event) => (
              <article
                key={event.eventId || event._id}
                className="group flex w-[82%] flex-none snap-start flex-col overflow-hidden rounded-xl border border-[#E9DDE3] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:w-[47%] lg:w-[calc((100%-2.5rem)/3)]"
              >
                {/* Image */}
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    unoptimized
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />

                  <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#722F52] shadow-sm">
                    {event.category}
                  </span>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <h3 className="line-clamp-1 text-base font-semibold text-[#29252B] sm:text-lg">
                    {event.title}
                  </h3>

                  <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-500">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin size={14} className="shrink-0 text-[#722F52]" />
                      {event.location}
                    </span>

                    <span className="inline-flex items-center gap-1.5">
                      <CalendarDays
                        size={14}
                        className="shrink-0 text-[#722F52]"
                      />
                      {event.eventDate}
                    </span>
                  </div>

                  <p className="mt-3 line-clamp-2 text-sm leading-6 text-gray-600">
                    {event.description}
                  </p>

                  <Link
                    href={`/events/${event.eventId || event._id}`}
                    className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-[#722F52] transition-all hover:gap-2.5"
                  >
                    View Details
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default EventsCarousel;
