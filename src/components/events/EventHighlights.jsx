import React from "react";
import { CheckCircle2 } from "lucide-react";

const EventHighlights = ({ highlights }) => {
  if (!highlights?.length) return null;

  return (
    <section className="bg-white py-14">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="mb-6 text-2xl font-bold text-[#29252B] sm:text-3xl">
          Event <span className="text-[#722F52]">Highlights</span>
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-3 rounded-xl border border-[#E9DDE3] bg-[#FAF8F6] p-4"
            >
              <CheckCircle2 className="shrink-0 text-[#722F52]" size={18} />

              <p className="text-sm font-medium text-[#29252B]">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventHighlights;
