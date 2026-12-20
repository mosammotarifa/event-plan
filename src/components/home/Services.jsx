import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { getServices } from "@/lib/data";

const Services = async () => {
  const servicesData = await getServices();

  return (
    <section className="bg-white py-14 md:py-16">
      <div className="mx-auto max-w-6xl px-4">
        {/* Section Heading */}
        <div className="mb-10 text-center">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#722F52]">
            What We Do
          </p>

          <h2 className="text-2xl font-bold text-[#29252B] sm:text-3xl">
            Our Professional <span className="text-[#722F52]">Services</span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-500">
            From intimate celebrations to grand occasions, we bring your ideas
            to life with creativity and thoughtful planning.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {servicesData.slice(0, 3).map((service) => (
            <article
              key={service.serviceId || service._id}
              className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#E9DDE3] bg-[#FAF8F6] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              {/* Image */}
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  unoptimized
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                {service.category && (
                  <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#722F52] shadow-sm">
                    {service.category}
                  </span>
                )}
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col p-5">
                <h3 className="line-clamp-1 text-lg font-semibold text-[#29252B]">
                  {service.title}
                </h3>

                <p className="mt-2 line-clamp-2 text-sm leading-6 text-gray-600">
                  {service.description}
                </p>

                <Link
                  href={`/services/${service.serviceId || service._id}`}
                  className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-[#722F52] transition-all hover:gap-2.5"
                >
                  Explore Service
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* View All Services */}
        <div className="mt-10 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full bg-[#722F52] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#542039]"
          >
            View All Services
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Services;
