import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Sparkles } from "lucide-react";
import { getServiceById } from "@/lib/data";

export const dynamic = "force-dynamic";

const ServiceDetailsPage = async ({ params }) => {
  const { servicesId } = await params;
  const service = await getServiceById(servicesId);

  if (!service || service.status !== "active") {
    notFound();
  }

  return (
    <main className="bg-[#FAF8F6]">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#29252B]">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage: `url(${service.image})`,
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/20" />

        <div className="relative mx-auto max-w-6xl px-4 py-20 md:py-24">
          <Link
            href="/services"
            className="mb-8 inline-flex items-center gap-2 text-sm text-white/80 transition hover:text-white"
          >
            <ArrowLeft size={17} />
            Back to Services
          </Link>

          <div className="max-w-2xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-white/80">
              {service.category}
            </p>

            <h1 className="text-3xl font-semibold leading-tight text-white md:text-5xl">
              {service.title}
            </h1>

            <p className="mt-5 text-sm leading-7 text-white/80 md:text-base">
              {service.description}
            </p>

            <Link
              href={`/plan-your-event?serviceId=${service.serviceId || service._id}`}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#722F52] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#59213F]"
            >
              Book This Service
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* About This Service */}
      <section className="bg-white py-14 md:py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#722F52]">
              Discover Our Service
            </p>

            <h2 className="text-2xl font-semibold text-[#29252B] md:text-4xl">
              Making Your Vision a Reality.
            </h2>

            <p className="mt-5 text-sm leading-7 text-gray-600 md:text-base">
              {service.longDescription || service.description}
            </p>
          </div>
        </div>
      </section>

      {/* What's Included */}
      {service.features?.length > 0 && (
        <section className="py-14 md:py-16">
          <div className="mx-auto max-w-6xl px-4">
            <div className="mb-10 text-center">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#722F52]">
                What&apos;s Included
              </p>

              <h2 className="text-2xl font-semibold text-[#29252B] md:text-4xl">
                Everything You Need for a
                <span className="text-[#722F52]"> Beautiful Event.</span>
              </h2>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {service.features.map((feature, index) => (
                <div
                  key={index}
                  className="rounded-xl border border-[#E9DDE3] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-[#722F52]/10">
                    <CheckCircle2 size={20} className="text-[#722F52]" />
                  </div>

                  <h3 className="text-base font-semibold text-[#29252B]">
                    {feature.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Our Process */}
      {service.process?.length > 0 && (
        <section className="bg-white py-14 md:py-16">
          <div className="mx-auto max-w-6xl px-4">
            <div className="mb-10 text-center">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#722F52]">
                How We Do It
              </p>

              <h2 className="text-2xl font-semibold text-[#29252B] md:text-4xl">
                Our Planning Process
              </h2>

              <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-600">
                From the first conversation to the final celebration, we make
                every step thoughtful and organized.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {service.process.map((item, index) => (
                <div
                  key={index}
                  className="rounded-xl border border-[#E9DDE3] bg-[#FAF8F6] p-5"
                >
                  <div className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#722F52]/10 text-sm font-bold text-[#722F52]">
                    {String(item.step).padStart(2, "0")}
                  </div>

                  <h3 className="text-base font-semibold text-[#29252B]">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Final CTA */}
      <section className="bg-[#722F52] py-16">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <Sparkles className="mx-auto mb-4 text-white" size={28} />

          <h2 className="mx-auto max-w-2xl text-2xl font-semibold text-white md:text-4xl">
            Let&apos;s Make Your Next Celebration Extraordinary.
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/80 md:text-base">
            Tell us your vision. We&apos;ll help you turn it into a beautiful
            experience.
          </p>

          <Link
            href={`/plan-your-event?serviceId=${service.serviceId || service._id}`}
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-semibold text-[#722F52] transition hover:bg-[#FAF8F6]"
          >
            Start Planning
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default ServiceDetailsPage;
