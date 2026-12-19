import React from "react";
import { getEvents } from "@/lib/data";
import EventsCarousel from "./EventsCarousel";

const Events = async () => {
  const events = await getEvents();
  const completedEvents = events.filter(
    (event) => event.status === "completed",
  );

  return (
    <div>
      <EventsCarousel events={completedEvents} />
    </div>
  );
};

export default Events;
