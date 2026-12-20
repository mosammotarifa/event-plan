import MyConsultations from "@/components/plan-your-event/MyConsultations";
import MyEventRequests from "@/components/plan-your-event/MyEventRequests";
import React from "react";

export const dynamic = "force-dynamic";

const YourBookingPage = () => {
  return (
    <div>
      <MyConsultations />
      <MyEventRequests />
    </div>
  );
};

export default YourBookingPage;
