import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import About from "@/components/sections/About";
import CallToAction from "@/components/sections/CallToAction";
// временно скрыт: import Stats from "@/components/sections/Stats";
import WhyUs from "@/components/sections/WhyUs";
// временно скрыт: import Events from "@/components/sections/Events";
// временно скрыт: import Testimonials from "@/components/sections/Testimonials";
// временно скрыт: import Blog from "@/components/sections/Blog";
import Appointment from "@/components/sections/Appointment";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <About />
      <CallToAction />
      {/* временно скрыт: <Stats /> */}
      <WhyUs />
      {/* временно скрыт: <Events /> */}
      {/* временно скрыт: <Testimonials /> */}
      {/* временно скрыт: <Blog /> */}
      <Appointment />
    </>
  );
}
