import BlobHero from "@/components/BlobHero";
import AboutStats from "@/components/about/AboutStats";
import About from "@/components/sections/About";
import ServiceList from "@/components/service/ServiceList";
import AboutCta from "@/components/about/AboutCta";
import TeamSlider from "@/components/about/TeamSlider";
import WhyChoose from "@/components/about/WhyChoose";
// временно скрыт: import Positions from "@/components/about/Positions";
// временно скрыт: import TestimonialsSlider from "@/components/about/TestimonialsSlider";
import Appointment from "@/components/sections/Appointment";

export const metadata = { title: "О нас — Ruta Care" };

/* Страница «О нас» — меню «О нас», кнопка «Подробнее о нас» на главной, подвал. */
export default function AboutPage() {
  return (
    <>
      <section className="overflow-hidden bg-mint pb-16 pt-10 md:pb-20 md:pt-14">
        <BlobHero
          clipId="about-blob"
          accent="Заголовок страницы"
          rest="во вторую строку"
          text="2–3 предложения о Ruta-Care: кто вы и как помогаете семьям заботиться о близких."
          button={{ label: "Связаться", href: "/contact" }}
          photoNote="Фото для страницы «О нас»"
        />
      </section>
      <AboutStats />
      <About variant="page" />
      <ServiceList centered />
      <AboutCta light eyebrowHref="/contact" />
      <TeamSlider />
      <WhyChoose />
      {/* временно скрыт (30.11, по просьбе владельца): <Positions /> */}
      {/* временно скрыт (30.11, по просьбе владельца): <TestimonialsSlider /> */}
      <Appointment bgClass="bg-mint" />
    </>
  );
}
