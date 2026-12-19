import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Heart } from "lucide-react";

const AboutHero = () => {
  return (
    <section className="overflow-hidden bg-[#FAF8F6] py-14 sm:py-16 md:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20">
          {/* Left Content */}
          <div className="order-2 lg:order-1">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#722F52]/20 bg-white px-4 py-2">
              <Heart size={15} className="shrink-0 text-[#722F52]" />
              <span className="text-[10px] font-semibold tracking-[0.2em] text-[#722F52] sm:text-xs">
                ABOUT BLISS HAUS
              </span>
            </div>

            <h1 className="max-w-xl text-3xl font-semibold leading-[1.2] text-[#29252B] sm:text-4xl md:text-5xl lg:text-[3.4rem] xl:text-6xl">
              We Turn Your Moments Into{" "}
              <span className="text-[#722F52]">Lasting Memories.</span>
            </h1>

            <p className="mt-5 max-w-lg text-sm leading-7 text-gray-600 sm:mt-6 sm:text-base sm:leading-8">
              At Bliss Haus, we believe every celebration deserves something
              extraordinary. We bring creativity, passion, and thoughtful
              planning together to make your special moments truly
              unforgettable.
            </p>

            {/* Buttons */}
            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#722F52] px-7 py-3.5 text-sm font-medium text-white transition duration-300 hover:bg-[#59213F] hover:shadow-lg"
              >
                Let&apos;s Talk
                <ArrowUpRight size={17} />
              </Link>

              <Link
                href="/services"
                className="inline-flex items-center justify-center rounded-full border border-[#722F52] px-7 py-3.5 text-sm font-medium text-[#722F52] transition duration-300 hover:bg-[#722F52] hover:text-white"
              >
                Explore Our Events
              </Link>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative order-1 mx-auto w-full max-w-xl lg:order-2">
            <div className="relative h-[280px] overflow-hidden rounded-2xl sm:h-[380px] md:h-[450px] lg:h-[480px] xl:h-[530px]">
              <Image
                src="/about-us.png"
                alt="Beautifully planned wedding celebration by Bliss Haus"
                fill
                priority
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>

            {/* Decorative Label */}
            <div className="absolute -bottom-4 left-3 rounded-xl border border-[#E6DDE1] bg-white px-4 py-3 shadow-lg sm:-bottom-5 sm:left-6 sm:px-6 sm:py-4 lg:-left-8">
              <p className="text-xs font-semibold text-[#722F52] sm:text-sm">
                Every Detail Matters
              </p>
              <p className="mt-1 text-[10px] text-gray-500 sm:text-xs">
                Every Moment Deserves Magic
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
