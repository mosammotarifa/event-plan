import { Phone, Mail, MapPin, MessageCircle, ArrowUpRight } from "lucide-react";

const contactItems = [
  {
    title: "Call Us",
    description: "Speak directly with our event planning team.",
    value: "+880 1XXX-XXXXXX",
    icon: Phone,
    link: "tel:+8801XXXXXXXXX",
  },
  {
    title: "Email Us",
    description: "Send us your questions or event ideas.",
    value: "hello@blisshaus.com",
    icon: Mail,
    link: "mailto:hello@blisshaus.com",
  },
  {
    title: "Visit Our Office",
    description: "We would love to meet and discuss your event.",
    value: "Dhaka, Bangladesh",
    icon: MapPin,
    link: "#location",
  },
  {
    title: "WhatsApp",
    description: "Connect with us for a quick conversation.",
    value: "Chat with our team",
    icon: MessageCircle,
    link: "https://wa.me/8801XXXXXXXXX",
  },
];

export default function ContactInfo() {
  return (
    <section className="bg-[#FAF8F6] py-14 md:py-16">
      <div className="mx-auto max-w-6xl px-4">
        {/* Section Heading */}
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#722F52]">
            Get In Touch
          </p>

          <h2 className="mt-2 text-2xl font-bold text-[#29252B] sm:text-3xl">
            We&apos;d Love to Hear From You
          </h2>

          <p className="mt-3 text-sm leading-6 text-[#6B646A]">
            Have questions or planning something special? Our team is always
            happy to help you.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {contactItems.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group flex flex-col rounded-xl border border-[#E9DDE3] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#722F52]/30 hover:shadow-md"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#722F52]/10 text-[#722F52] transition-all duration-300 group-hover:bg-[#722F52] group-hover:text-white">
                  <Icon size={20} />
                </div>

                <h3 className="mt-4 text-base font-semibold text-[#29252B]">
                  {item.title}
                </h3>

                <p className="mt-1.5 text-sm leading-6 text-[#777078]">
                  {item.description}
                </p>

                <a
                  href={item.link}
                  target={item.link.startsWith("https") ? "_blank" : undefined}
                  rel={
                    item.link.startsWith("https")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-[#722F52]"
                >
                  {item.value}
                  <ArrowUpRight size={15} />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
