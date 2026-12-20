import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { getServices } from "@/lib/data";

export const dynamic = "force-dynamic";

const ServicesPage = async () => {
  const servicesData = await getServices();

  const activeServices = servicesData.filter(
    (service) => service.status === "active",
  );

  return (
    <main className="bg-[#FAF8F6]">
      {/* Services Hero */}
      <section className="py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#722F52]">
            What We Offer
          </p>

          <h1 className="mx-auto max-w-3xl text-3xl font-semibold leading-tight text-[#29252B] sm:text-4xl md:text-5xl">
            Thoughtfully Planned,
            <span className="text-[#722F52]"> Beautifully Celebrated.</span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base">
            From intimate gatherings to grand celebrations, discover our event
            planning services designed to turn your vision into unforgettable
            experiences.
          </p>
        </div>
      </section>

      {/* All Services */}
      <section className="bg-white py-14 md:py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-10">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#722F52]">
              Explore Our Services
            </p>

            <h2 className="text-2xl font-semibold text-[#29252B] sm:text-3xl">
              Services We Provide
            </h2>

            <p className="mt-2 max-w-xl text-sm leading-6 text-gray-500">
              Find the perfect planning service for your next special occasion.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {activeServices.map((service) => (
              <article
                key={service.serviceId || service._id}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#E9DDE3] bg-[#FAF8F6] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                {/* Service Image */}
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    unoptimized
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />

                  <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#722F52] shadow-sm">
                    {service.category}
                  </span>
                </div>

                {/* Service Content */}
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="line-clamp-1 text-lg font-semibold text-[#29252B]">
                    {service.title}
                  </h3>

                  <p className="mt-2 line-clamp-2 text-sm leading-6 text-gray-600">
                    {service.description}
                  </p>

                  <Link
                    href={`/services/${service.serviceId || service._id}`}
                    className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-[#722F52] transition-all duration-300 hover:gap-2.5"
                  >
                    Explore Service
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default ServicesPage;
