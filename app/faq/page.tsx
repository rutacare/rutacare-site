import BlobHero, { type Circle, type Dot } from "@/components/BlobHero";
import FaqBlock from "@/components/living/FaqBlock";
import CommonQuestions from "@/components/faq/CommonQuestions";
import Appointment from "@/components/sections/Appointment";

export const metadata = { title: "FAQ — Ruta Care" };

/*
  Фигура первого блока FAQ (по видео): высокая скруглённая «капсула» справа,
  большой круг слева вверху, маленькие круги слева и «облачко» снизу. Блок 335×260.
*/
const faqCircles: Circle[] = [
  [252, 85, 83], // капсула: верх
  [252, 130, 83], // капсула: середина
  [252, 177, 83], // капсула: низ
  [145, 72, 60], // большой круг слева вверху
  [57, 137, 33], // маленький слева
  [23, 222, 22], // совсем маленький слева внизу
  [118, 208, 58], // нижнее облачко
  [185, 222, 42],
  [150, 236, 26],
];
const faqDots: Dot[] = [
  { cls: "bg-accent", float: "float-a", left: "25%", top: "20%", width: "10%" },
  { cls: "bg-primary", float: "float-b", left: "32%", top: "64%", width: "26%" },
  { cls: "bg-slate", float: "float-c", left: "71%", top: "60%", width: "18%" },
];

/* Страница FAQ — ссылка «FAQ» в подвале. */
export default function FaqPage() {
  return (
    <>
      <section className="overflow-hidden bg-mint pb-16 pt-10 md:pb-20 md:pt-14">
        <BlobHero
          clipId="faq-blob"
          eyebrow="FAQ"
          accent="Всё, что важно знать."
          accentOneLine
          rest="Разбираем вместе."
          text="2–3 предложения: здесь собраны ответы на вопросы, которые чаще всего задают семьи."
          photoNote="Фото для страницы FAQ"
          shape={{ w: 335, h: 260, circles: faqCircles, dots: faqDots }}
        />
      </section>
      <FaqBlock />
      <CommonQuestions />
      <Appointment />
    </>
  );
}
