import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  CalendarCheck,
  CheckCircle2,
  HeartHandshake,
  Sparkles,
} from "lucide-react";
import { getReasons } from "@/lib/data";

const reasonIcons = [Sparkles, CalendarCheck, HeartHandshake, Award];

const WhyChooseUs = async () => {
  const reasons = await getReasons();

  return (
    <section className="bg-[#FAF8F6] py-14 md:py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
          {/* Left Side - Image */}
          <div className="relative mx-auto w-full max-w-lg">
            <div className="relative h-[340px] overflow-hidden rounded-2xl border border-[#E9DDE3] sm:h-[420px]">
              <Image
                src="/event-plan-whychooseus.png"
                alt="Beautifully organized event venue"
                fill
                className="object-cover transition duration-700 hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            {/* Image Badge */}
            <div className="absolute -bottom-4 right-3 rounded-xl bg-[#722F52] px-4 py-3 text-white shadow-lg sm:-bottom-5 sm:right-4 sm:px-5 sm:py-4">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 size={22} className="shrink-0" />
                <div>
                  <p className="text-sm font-semibold">Every Detail Matters</p>
                  <p className="text-[11px] text-white/80">
                    Your vision, our commitment
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="pt-4 lg:pt-0">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#722F52]">
              Why Choose Bliss Haus
            </p>

            <h2 className="text-2xl font-bold leading-tight text-[#29252B] sm:text-3xl md:text-4xl">
              More Than Planning,
              <span className="text-[#722F52]"> We Create Memories.</span>
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-gray-600">
              Every celebration deserves thoughtful planning and personal care.
              We bring your ideas together with creativity and seamless
              execution.
            </p>

            {/* Reasons */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {reasons.map((reason, index) => {
                const ReasonIcon = reasonIcons[index % reasonIcons.length];

                return (
                  <div
                    key={reason.reasonId || reason._id || index}
                    className="group rounded-xl border border-[#E9DDE3] bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-[#722F52]/10 text-[#722F52] transition duration-300 group-hover:bg-[#722F52] group-hover:text-white">
                      <ReasonIcon size={18} />
                    </div>

                    <h3 className="text-sm font-semibold text-[#29252B] transition group-hover:text-[#722F52]">
                      {reason.title}
                    </h3>

                    <p className="mt-1.5 text-xs leading-5 text-gray-600">
                      {reason.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* CTA */}
            <Link
              href="/plan-your-event"
              className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-[#722F52] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#542039]"
            >
              Let&apos;s Plan Your Event
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
