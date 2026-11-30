import BlobHero from "@/components/BlobHero";
import OptionsGrid from "@/components/living/OptionsGrid";
import AboutCta from "@/components/about/AboutCta";
import FaqBlock from "@/components/living/FaqBlock";

export const metadata = { title: "Варианты ухода — Ruta Care" };

/* Страница «Варианты ухода» — меню «Услуги», подвал, надпись над названием услуги на слайдах и подстраницах. */
export default function LivingOptionsPage() {
  return (
    <>
      <section className="overflow-hidden bg-mint pb-16 pt-10 md:pb-20 md:pt-14">
        <BlobHero
          clipId="living-blob"
          eyebrow="Варианты ухода"
          accent="Заголовок страницы"
          rest="во вторую строку"
          text="2–3 предложения о вариантах ухода: чем они отличаются и как выбрать подходящий."
          photoNote="Фото для страницы «Варианты ухода»"
        />
      </section>
      <OptionsGrid />
      <AboutCta light eyebrowHref="/contact" button={{ label: "Записаться", href: "/contact" }} />
      <FaqBlock />
    </>
  );
}
