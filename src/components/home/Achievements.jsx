import { getAchievements } from "@/lib/data";
import {
  CalendarCheck,
  CalendarClock,
  Users,
  HeartHandshake,
} from "lucide-react";

const Achievements = async () => {
  const achievementsData = await getAchievements();
  const icons = [CalendarCheck, CalendarClock, Users, HeartHandshake];

  return (
    <section className="bg-white py-14 md:py-16">
      <div className="mx-auto max-w-6xl px-4">
        {/* Heading */}
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#722F52]">
            Our Achievements
          </p>

          <h2 className="text-2xl font-bold text-[#29252B] sm:text-3xl">
            Every Event Tells a Story
          </h2>

          <p className="mt-3 text-sm leading-6 text-gray-500">
            Our journey of creating beautiful moments and unforgettable
            experiences.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
          {achievementsData.map((item, index) => {
            const Icon = icons[index % icons.length];

            return (
              <div
                key={item._id || item.title || index}
                className="group rounded-xl border border-[#E9DDE3] bg-[#FAF8F6] p-5 text-center transition duration-300 hover:-translate-y-0.5 hover:shadow-sm"
              >
                <div className="mb-3 flex justify-center">
                  <div className="rounded-lg bg-white p-2.5 text-[#722F52] shadow-sm transition duration-300 group-hover:bg-[#722F52] group-hover:text-white">
                    <Icon size={20} strokeWidth={1.75} />
                  </div>
                </div>

                <h3 className="text-2xl font-bold tracking-tight text-[#722F52] sm:text-3xl">
                  {item.number}
                </h3>

                <p className="mt-1.5 text-xs font-medium text-gray-600 sm:text-sm">
                  {item.title}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
