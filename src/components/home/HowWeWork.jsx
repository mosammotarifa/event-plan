import { getHowWeWork } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import React from "react";

const HowWeWork = async () => {
  const steps = await getHowWeWork();

  return (
    <section className="bg-[#FAF8F6] py-14 md:py-16">
      <div className="mx-auto max-w-6xl px-4">
        {/* Section Heading */}
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#722F52]">
            Our Process
          </p>

          <h2 className="mt-2 text-2xl font-bold text-[#29252B] sm:text-3xl">
            How We Bring Your Vision to Life
          </h2>

          <p className="mt-3 text-sm leading-6 text-gray-600">
            From the first conversation to the final celebration, we&apos;re
            with you every step of the way.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div
              key={step.step}
              className="group rounded-xl border border-[#E9DDE3] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              {/* Step Number */}
              <div className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#722F52]/10 text-sm font-bold text-[#722F52] transition group-hover:bg-[#722F52] group-hover:text-white">
                {String(step.step).padStart(2, "0")}
              </div>

              {/* Content */}
              <h3 className="mb-2 text-base font-semibold text-[#29252B]">
                {step.title}
              </h3>

              <p className="text-sm leading-6 text-gray-600">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-10 text-center">
          <Link
            href="/plan-your-event"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#722F52] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#59233F]"
          >
            Let&apos;s Plan Your Event
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HowWeWork;
