import React from "react";
import Achievements from "@/components/home/Achievements";
import Banner from "@/components/home/Banner";
import CTA from "@/components/home/CTA";
import Events from "@/components/home/Events";
import FAQ from "@/components/home/FAQ";
import HowWeWork from "@/components/home/HowWeWork";
import Services from "@/components/home/Services";
import Testimonials from "@/components/home/Testimonials";
import WhyChooseUs from "@/components/home/WhyChooseUs";

export const dynamic = "force-dynamic";

const Home = () => {
  return (
    <div>
      <Banner />
      <Achievements />
      <Events />
      <Services />
      <WhyChooseUs />
      <Testimonials />
      <HowWeWork />
      <FAQ />
      <CTA />
    </div>
  );
};

export default Home;
