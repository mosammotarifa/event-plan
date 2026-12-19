import { getHowWeWork } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import React from "react";

const HowWeWork = async () => {
  const steps = await getHowWeWork();

  return (
    <section className="bg-[#FAF8F6] py-12 sm:py-16 md:py-20">
      <div className="container mx-auto px-4">
        {/* Section Heading */}
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12 md:mb-16">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#722F52] sm:text-sm sm:tracking-[0.25em]">
            OUR PROCESS
          </p>

          <h2 className="mt-3 text-2xl font-bold text-[#29252B] sm:text-3xl md:text-4xl">
            How We Bring Your Vision to Life
          </h2>

          <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
            From the first conversation to the final celebration, we&apos;re
            with you every step of the way.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4 lg:gap-7">
          {steps.map((step) => (
            <div
              key={step.step}
              className="group relative rounded-2xl border border-[#eee4e9] bg-white p-5 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl sm:p-6 md:p-7"
            >
              {/* Step Number */}
              <div className="mb-5 flex items-center justify-between sm:mb-7">
                <span className="text-3xl font-bold text-[#722F52]/20 transition group-hover:text-[#722F52] sm:text-4xl">
                  {step.step}
                </span>
              </div>

              {/* Content */}
              <h3 className="mb-3 text-lg font-bold text-[#29252B] sm:text-xl">
                {step.title}
              </h3>

              <p className="text-sm leading-7 text-gray-600">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-10 text-center sm:mt-12 md:mt-14">
          <Link
            href="/plan-your-event"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#722F52] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#59233F] sm:px-7 sm:text-base"
          >
            Let&apos;s Plan Your Event
            <ArrowUpRight size={19} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HowWeWork;
