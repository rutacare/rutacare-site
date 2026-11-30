import BlobHero from "../BlobHero";

/* Первый блок страницы «Контакты»: общий блок с фото в «облаке» (components/BlobHero). */
export default function ContactHero() {
  return (
    <section className="overflow-hidden bg-mint pb-20 pt-10 md:pb-24 md:pt-14">
      <BlobHero
        clipId="contact-blob"
        eyebrow="Контакты"
        accent="Заголовок страницы"
        rest="во вторую строку"
        text="2–3 предложения: как Ruta-Care помогает семьям и почему с нами легко связаться."
        photoNote="Фото для страницы контактов"
      />
    </section>
  );
}
