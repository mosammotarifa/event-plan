import Image from "next/image";
import { Quote, Star } from "lucide-react";
import React from "react";

const TestimonialCard = ({ review }) => {
  const initials = review.clientName
    ?.split(" ")
    .map((name) => name[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="mx-2 flex h-[210px] w-[265px] shrink-0 flex-col justify-between rounded-xl border border-[#E9DDE3] bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-md sm:mx-2.5 sm:w-[295px] sm:p-5 md:w-[320px]">
      {/* Rating and Quote */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <div className="flex gap-1">
            {Array.from({ length: 5 }, (_, index) => (
              <Star
                key={index}
                size={14}
                fill={index < review.rating ? "#D6A443" : "none"}
                color="#D6A443"
              />
            ))}
          </div>

          <Quote size={20} className="text-[#722F52]/25" />
        </div>

        {/* Review */}
        <p className="line-clamp-3 text-sm leading-6 text-gray-600">
          {review.review}
        </p>
      </div>

      {/* Client Information */}
      <div className="mt-3 flex items-center gap-3 border-t border-[#f0e9ed] pt-3">
        {review.clientImage ? (
          <Image
            src={review.clientImage}
            alt={review.clientName || "Client avatar"}
            width={38}
            height={38}
            unoptimized
            className="h-9 w-9 shrink-0 rounded-full border border-[#722F52]/20 object-cover"
          />
        ) : (
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#722F52]/10 text-xs font-bold text-[#722F52]">
            {initials}
          </div>
        )}

        <div className="min-w-0">
          <h3 className="truncate text-sm font-semibold text-[#29252B]">
            {review.clientName}
          </h3>

          <p className="text-xs text-[#722F52]">{review.eventType}</p>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
