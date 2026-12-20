import React from "react";
import { getTestimonials } from "@/lib/data";
import TestimonialMarquee from "./TestimonialMarquee";
import TestimonialFormToggle from "./TestimonialFormToggle";

const Testimonials = async () => {
  const testimonials = await getTestimonials();

  return (
    <section className="overflow-hidden bg-white py-14 md:py-16">
      <div className="mx-auto max-w-6xl px-4">
        {/* Section Heading */}
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#722F52]">
            Kind Words
          </p>

          <h2 className="mt-2 text-2xl font-bold text-[#29252B] sm:text-3xl">
            Stories From Our Happy Clients
          </h2>

          <p className="mt-3 text-sm leading-6 text-gray-600">
            Every celebration leaves behind a beautiful memory. Here are words
            from the clients who trusted us with their special moments.
          </p>
        </div>
      </div>

      {/* Testimonial Marquee */}
      <div className="relative">
        {testimonials?.length > 0 ? (
          <TestimonialMarquee testimonials={testimonials} />
        ) : (
          <p className="py-8 text-center text-sm text-gray-500">
            No reviews available yet.
          </p>
        )}
      </div>

      {/* Bottom CTA */}
      <div className="mx-auto mt-10 max-w-6xl px-4 text-center">
        <TestimonialFormToggle />
      </div>
    </section>
  );
};

export default Testimonials;
