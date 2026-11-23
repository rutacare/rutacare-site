import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import About from "@/components/sections/About";
import CallToAction from "@/components/sections/CallToAction";
import Stats from "@/components/sections/Stats";
import WhyUs from "@/components/sections/WhyUs";
import Events from "@/components/sections/Events";
import Testimonials from "@/components/sections/Testimonials";
import Blog from "@/components/sections/Blog";
import Appointment from "@/components/sections/Appointment";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <About />
      <CallToAction />
      <Stats />
      <WhyUs />
      <Events />
      <Testimonials />
      <Blog />
      <Appointment />
    </>
  );
}
