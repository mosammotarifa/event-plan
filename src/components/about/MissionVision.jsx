import React from "react";
import { HeartHandshake, Eye, Sparkles } from "lucide-react";

const MissionVision = () => {
  return (
    <section className="bg-[#FAF8F6] py-14 md:py-20">
      <div className="mx-auto max-w-5xl px-4">
        {/* Section Heading */}
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#722F52]">
            What Drives Us
          </p>

          <h2 className="text-2xl font-semibold text-[#29252B] sm:text-3xl md:text-4xl">
            Our Purpose, <span className="text-[#722F52]">Our Promise.</span>
          </h2>

          <p className="mt-3 text-sm leading-7 text-gray-600 sm:text-base">
            Every beautiful celebration begins with a purpose. Our mission and
            vision guide everything we create at Bliss Haus.
          </p>
        </div>

        {/* Mission & Vision Cards */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* Mission Card */}
          <div className="group rounded-xl border border-[#E9DDE3] bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md md:p-7">
            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg bg-[#722F52]/10">
              <HeartHandshake size={22} className="text-[#722F52]" />
            </div>

            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#722F52]">
              Our Mission
            </p>

            <h3 className="text-xl font-semibold text-[#29252B] md:text-2xl">
              Making Every Moment Meaningful.
            </h3>

            <p className="mt-3 text-sm leading-7 text-gray-600">
              Our mission is to transform our clients&apos; ideas into
              beautiful celebrations through creative planning, personalized
              experiences, and careful attention to every detail.
            </p>

            <div className="mt-5 flex items-center gap-2 text-xs font-semibold text-[#722F52]">
              <Sparkles size={15} />
              <span>Creating with Passion</span>
            </div>
          </div>

          {/* Vision Card */}
          <div className="group rounded-xl bg-[#722F52] p-6 text-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md md:p-7">
            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg bg-white/15">
              <Eye size={22} className="text-white" />
            </div>

            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/75">
              Our Vision
            </p>

            <h3 className="text-xl font-semibold md:text-2xl">
              Becoming Part of Every Beautiful Story.
            </h3>

            <p className="mt-3 text-sm leading-7 text-white/85">
              Our vision is to become a trusted event-planning brand known for
              creativity, quality, and unforgettable experiences, making every
              celebration truly special.
            </p>

            <div className="mt-5 flex items-center gap-2 text-xs font-semibold text-white">
              <Sparkles size={15} />
              <span>Growing with Purpose</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionVision;
