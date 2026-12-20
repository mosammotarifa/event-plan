"use client";

import React, { useState } from "react";
import { Plus, Minus, MessageCircle, ArrowUpRight } from "lucide-react";
import Link from "next/link";

const FAQAccordion = ({ faqData }) => {
  const [activeId, setActiveId] = useState(faqData?.[0]?.id ?? null);

  const handleToggle = (id) => {
    setActiveId(activeId === id ? null : id);
  };

  return (
    <section className="bg-white py-14 md:py-16">
      <div className="mx-auto max-w-6xl px-4">
        {/* Heading */}
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#722F52]">
            Got Questions?
          </p>

          <h2 className="text-2xl font-bold text-[#29252B] sm:text-3xl">
            Frequently Asked Questions
          </h2>

          <p className="mt-3 text-sm leading-6 text-gray-500">
            Everything you need to know about planning your perfect celebration
            with Bliss Haus.
          </p>
        </div>

        {/* FAQ Content */}
        <div className="grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
          {/* Left Side */}
          <div className="rounded-xl bg-[#722F52] p-6 text-white shadow-sm sm:p-7">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/15">
              <MessageCircle size={20} />
            </div>

            <h3 className="mt-4 text-xl font-semibold">
              Still have questions?
            </h3>

            <p className="mt-2 text-sm leading-6 text-white/80">
              Our team is always ready to help you plan your next special event
              or answer custom inquiries.
            </p>

            <Link
              href="/contact-us"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#722F52] transition hover:bg-[#FAF8F6]"
            >
              Contact Us
              <ArrowUpRight size={16} />
            </Link>
          </div>

          {/* Right Side */}
          <div className="space-y-3">
            {faqData.map((faq) => {
              const isOpen = activeId === faq.id;

              return (
                <div
                  key={faq.id}
                  className={`rounded-xl border p-4 transition-all duration-200 sm:px-5 ${
                    isOpen
                      ? "border-[#722F52]/50 bg-[#FAF8F6] shadow-sm"
                      : "border-[#E9DDE3] bg-white hover:border-[#722F52]/30"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleToggle(faq.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="text-sm font-semibold text-[#29252B] sm:text-base">
                      {faq.question}
                    </span>

                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#722F52]/10 text-[#722F52]">
                      {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                    </span>
                  </button>

                  {isOpen && (
                    <p className="mt-3 border-t border-[#E9DDE3] pt-3 text-sm leading-6 text-gray-600">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQAccordion;
