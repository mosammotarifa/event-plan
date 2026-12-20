import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const CTA = () => {
  return (
    <section className="bg-[#FAF8F6] px-4 py-12 md:py-16">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-2xl shadow-lg">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/event-plan-cta.png"
            alt="Beautiful wedding celebration"
            fill
            sizes="(max-width: 1152px) 100vw, 1152px"
            className="object-cover"
          />
        </div>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#291521]/95 via-[#351D2B]/85 to-[#351D2B]/35" />

        {/* Decorative Circles */}
        <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full border border-white/15" />
        <div className="absolute -right-10 -top-14 h-52 w-52 rounded-full border border-white/15" />

        {/* Main Content */}
        <div className="relative z-10 flex min-h-[360px] items-center px-6 py-12 sm:px-10 md:min-h-[400px] md:px-14">
          <div className="max-w-xl">
            {/* Badge */}
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E8A7C1]/50 bg-white/10 px-3.5 py-1.5 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-[#E8A7C1]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F5C8D9]">
                Bliss Haus — Your Dream, Our Passion
              </span>
            </div>

            {/* Heading */}
            <h2 className="font-serif text-3xl font-medium leading-[1.15] tracking-tight text-white sm:text-4xl md:text-5xl">
              Every Love Story Deserves a Beautiful{" "}
              <span className="italic text-[#EBAFC5]">Celebration.</span>
            </h2>

            {/* Description */}
            <p className="mt-4 max-w-lg text-sm leading-7 text-white/80 sm:text-base">
              From intimate weddings to grand celebrations, we create magical
              moments filled with elegance and unforgettable memories.
            </p>

            {/* CTA Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/plan-your-event"
                className="group inline-flex items-center gap-2 rounded-full bg-[#E8A7C1] px-6 py-3 text-sm font-semibold text-[#351D2B] shadow-md transition hover:-translate-y-0.5 hover:bg-white"
              >
                Plan Your Event
                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>

              <Link
                href="/services"
                className="group inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:-translate-y-0.5 hover:bg-white hover:text-[#351D2B]"
              >
                Explore Services
                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
