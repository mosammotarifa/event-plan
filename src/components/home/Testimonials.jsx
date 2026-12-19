import React from "react";
import { getTestimonials } from "@/lib/data";
import TestimonialMarquee from "./TestimonialMarquee";
import TestimonialFormToggle from "./TestimonialFormToggle";

const Testimonials = async () => {
  const testimonials = await getTestimonials();

  return (
    <section className="overflow-hidden bg-[#FAF8F6] py-12 sm:py-16 md:py-20">
      <div className="container mx-auto px-4">
        {/* Section Heading */}
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12 md:mb-14">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#722F52] sm:text-sm sm:tracking-[0.25em]">
            KIND WORDS
          </p>

          <h2 className="mt-3 text-2xl font-bold text-[#29252B] sm:text-3xl md:text-4xl">
            Stories From Our Happy Clients
          </h2>

          <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
            Every celebration leaves behind a beautiful memory. Here are some
            words from the people who trusted us to make their special moments
            unforgettable.
          </p>
        </div>

        {/* Testimonial Marquee */}
        {testimonials?.length > 0 ? (
          <TestimonialMarquee testimonials={testimonials} />
        ) : (
          <p className="py-8 text-center text-sm text-gray-500 sm:py-10 sm:text-base">
            No reviews available yet.
          </p>
        )}

        {/* Bottom CTA */}
        <div className="mt-10 text-center sm:mt-12 md:mt-14">
          <TestimonialFormToggle />
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
