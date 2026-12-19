import ConsultationBooking from "@/components/contact/ConsultationBooking";
import ContactHero from "@/components/contact/ContactHero";
import ContactInfo from "@/components/contact/ContactInfo";
import React from "react";

const ContactUsPage = () => {
  return (
    <div>
      <ContactHero />
      <ContactInfo />
      <ConsultationBooking />
    </div>
  );
};

export default ContactUsPage;
