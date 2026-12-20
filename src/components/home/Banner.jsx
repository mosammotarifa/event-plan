import Image from "next/image";
import Link from "next/link";
import React from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";

const Banner = () => {
  return (
    <section className="relative overflow-hidden bg-[#291521]">
      {/* Background Image */}
      <div className="relative min-h-[500px] w-full sm:min-h-[560px] md:min-h-[600px]">
        <Image
          src="/event-plan-banner.png"
          fill
          priority
          alt="Event planning banner"
          className="object-cover"
          sizes="100vw"
        />

        {/* Editorial Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#23101B]/70 via-[#23101B]/55 to-[#23101B]/80" />

        {/* Banner Content */}
        <div className="relative z-10 mx-auto flex min-h-[500px] max-w-6xl flex-col items-center justify-center px-4 py-16 text-center sm:min-h-[560px] sm:px-6 md:min-h-[600px]">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 backdrop-blur-sm">
            <Sparkles size={14} className="text-[#E6C073]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F5E6CC]">
              Bliss Haus · Bespoke Event Planning
            </span>
          </div>

          <h1 className="max-w-3xl text-3xl font-bold leading-[1.15] text-white sm:text-5xl md:text-6xl">
            Your Moments, Our Passion,
            <span className="mt-1 block font-serif italic text-[#E6C073]">
              Perfectly Planned.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-7 text-white/85 sm:text-base">
            From intimate weddings and cultural celebrations to corporate
            galas, we craft memorable experiences with timeless elegance.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <Link
              href="/plan-your-event"
              className="inline-flex items-center gap-2 rounded-full bg-[#722F52] px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-[#5B2441]"
            >
              Plan Your Event
              <ArrowUpRight size={17} />
            </Link>

            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white hover:text-[#29252B]"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
