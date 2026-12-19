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
      <section className="py-14 sm:py-20 lg:py-28">
        <div className="container mx-auto px-4 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[3px] text-[#722F52]">
            What We Offer
          </p>

          <h1 className="mx-auto max-w-4xl text-3xl font-semibold leading-tight text-[#29252B] sm:text-4xl md:text-5xl lg:text-6xl">
            Thoughtfully Planned,
            <span className="text-[#722F52]"> Beautifully Celebrated.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-600 sm:mt-6 sm:text-base sm:leading-8">
            From intimate gatherings to grand celebrations, discover our event
            planning services designed to turn your vision into unforgettable
            experiences.
          </p>
        </div>
      </section>

      {/* All Services */}
      <section className="bg-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[2px] text-[#722F52]">
              Explore Our Services
            </p>

            <h2 className="text-3xl font-semibold text-[#29252B] md:text-4xl">
              Services We Provide
            </h2>

            <p className="mt-4 max-w-xl leading-7 text-gray-500">
              Find the perfect planning service for your next special occasion.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8">
            {activeServices.map((service) => (
              <div
                key={service.serviceId || service._id}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#722F52]/10 bg-[#FAF8F6] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                {/* Service Image */}
                <div className="relative h-56 overflow-hidden sm:h-60 lg:h-64">
                  <Image
                    src={service.image}
                    alt={service.title}
                    unoptimized
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />
                </div>

                {/* Service Content */}
                <div className="flex flex-1 flex-col p-6">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#722F52]">
                    {service.category}
                  </p>

                  <h3 className="text-xl font-semibold text-[#29252B]">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    {service.description}
                  </p>

                  <Link
                    href={`/services/${service.serviceId || service._id}`}
                    className="mt-auto inline-flex items-center gap-2 pt-6 font-semibold text-[#722F52] transition-all duration-300 hover:gap-3"
                  >
                    Explore Service
                    <ArrowUpRight size={18} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default ServicesPage;
