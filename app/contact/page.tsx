import ContactHero from "@/components/contact/ContactHero";
import ContactForm from "@/components/contact/ContactForm";

export const metadata = { title: "Контакты — Ruta Care" };

/* Страница «Контакты» — открывается кнопкой «Связаться» в шапке и ссылками в подвале. */
export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactForm />
    </>
  );
}
