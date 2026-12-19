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
    <section className="bg-[#FAF8F6] py-12 sm:py-16 md:py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <div className="grid items-center gap-10 sm:gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left Side - Image */}
          <div className="relative mx-auto w-full max-w-lg">
            <div className="relative h-[350px] overflow-hidden rounded-3xl sm:h-[450px] md:h-[550px]">
              <Image
                src="/event-plan-whychooseus.png"
                alt="Beautifully organized event venue"
                fill
                className="object-cover transition duration-700 hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            {/* Image Badge */}
            <div className="absolute -bottom-5 right-0 rounded-2xl bg-[#722F52] p-4 text-white shadow-xl sm:-bottom-6 sm:-right-2 sm:p-5 md:-right-6 md:p-7">
              <div className="flex items-center gap-2 sm:gap-3">
                <CheckCircle2 size={26} className="shrink-0 sm:hidden" />
                <CheckCircle2
                  size={30}
                  className="hidden shrink-0 sm:block"
                />
                <div>
                  <p className="text-sm font-bold sm:text-base">
                    Every Detail Matters
                  </p>
                  <p className="text-[11px] text-white/80 sm:text-xs">
                    Your vision, our commitment
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="pt-5 lg:pt-0">
            <p className="mb-3 text-xs font-bold uppercase tracking-[2px] text-[#722F52] sm:text-sm sm:tracking-[3px]">
              Why Choose Event Plan?
            </p>

            <h2 className="text-2xl font-bold leading-tight text-[#29252B] sm:text-3xl md:text-4xl lg:text-5xl">
              More Than Planning,
              <span className="text-[#722F52]"> We Create Memories.</span>
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-gray-500 sm:mt-5 sm:text-base">
              Every celebration deserves thoughtful planning and special
              attention. We bring your ideas together with creativity, care,
              and organized execution to make every occasion meaningful.
            </p>

            {/* Reasons */}
            <div className="mt-7 grid gap-5 sm:mt-9 sm:grid-cols-2 sm:gap-6">
              {reasons.map((reason, index) => {
                const ReasonIcon = reasonIcons[index % reasonIcons.length];

                return (
                  <div
                    key={reason.reasonId || reason._id || index}
                    className="group flex gap-3 sm:gap-4"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#722F52] shadow-sm transition duration-300 group-hover:bg-[#722F52] group-hover:text-white sm:h-12 sm:w-12">
                      <ReasonIcon size={23} />
                    </div>

                    <div>
                      <h3 className="mb-2 text-sm font-bold text-[#29252B] transition group-hover:text-[#722F52] sm:text-base">
                        {reason.title}
                      </h3>

                      <p className="text-xs leading-6 text-gray-500 sm:text-sm">
                        {reason.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* CTA */}
            <Link
              href="/plan-your-event"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-[#722F52] px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:bg-[#542039] hover:shadow-lg sm:mt-10 sm:gap-3 sm:px-7 sm:py-3.5 sm:text-base"
            >
              Let&apos;s Plan Your Event
              <ArrowUpRight size={19} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
