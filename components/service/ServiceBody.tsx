import Photo from "../Photo";
import Reveal from "../Reveal";
import { Button } from "../ui";

/*
  Основная часть подстраницы услуги (по видео), кремовый фон:
  1. Слева заголовок и два абзаца, справа белая карточка «Остались вопросы?»
     с контактами Ruta-Care (как в подвале) и кнопкой «Связаться» → страница /contact.
  2. Большое фото на всю ширину.
  3. Статья: подзаголовки, абзацы, цитата с полосой слева, список.
  4. Два фото рядом, у каждого левый нижний угол срезан дугой.
  Каждый кусок появляется снизу, когда до него доходит прокрутка.
  Все тексты — заглушки, фото (кроме первого блока) — заглушки.
*/

function Icon({ d }: { d: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="shrink-0 text-primary" aria-hidden>
      <path d={d} />
    </svg>
  );
}

const para = "text-lg leading-relaxed text-text/90";
const sub = "text-[26px] font-medium text-ink md:text-[30px]";
const listItems = ["Пункт списка 1", "Пункт списка 2", "Пункт списка 3", "Пункт списка 4", "Пункт списка 5", "Пункт списка 6"];

export default function ServiceBody() {
  return (
    <section className="bg-surface pb-20 pt-14 md:pt-16">
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        {/* 1. Текст + карточка */}
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_340px] lg:gap-20">
          <Reveal y={40}>
            <h2 className="max-w-[600px] text-[32px] font-medium leading-[1.25] text-ink md:text-[38px]">
              Заголовок раздела об услуге в две строки
            </h2>
            <p className={`mt-6 max-w-[620px] ${para}`}>
              Абзац 1: 2–3 предложения о том, кому подходит эта услуга и в каких ситуациях семьи обращаются к Ruta-Care.
            </p>
            <p className={`mt-4 max-w-[620px] ${para}`}>
              Абзац 2: 1–2 предложения с приглашением связаться и узнать подробнее об услуге.
            </p>
          </Reveal>

          <Reveal y={40} delay={0.15}>
            <div className="rounded-2xl bg-white p-8 shadow-[0_10px_40px_rgba(58,61,56,0.06)]">
              <h3 className="text-[24px] font-medium text-ink">Остались вопросы?</h3>
              <ul className="mt-6 space-y-4 text-base text-primary-dark">
                <li className="flex items-center gap-3">
                  <Icon d="M12 2a7 7 0 00-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 00-7-7zm0 9.5A2.5 2.5 0 1112 6.5a2.5 2.5 0 010 5z" />
                  Адрес офиса
                </li>
                <li className="flex items-center gap-3">
                  <Icon d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1z" />
                  <a href="tel:+48889623970" className="link-line">+48 889 623 970</a>
                </li>
                <li className="flex items-center gap-3">
                  <Icon d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4.2l-8 5-8-5V6l8 5 8-5z" />
                  <a href="mailto:info@rutacare.pl" className="link-line">info@rutacare.pl</a>
                </li>
              </ul>
              <Button href="/contact" variant="mint" className="mt-9">Связаться</Button>
            </div>
          </Reveal>
        </div>

        {/* 2. Большое фото */}
        <Reveal y={60} duration={0.9} className="mt-16">
          <Photo note="Большое фото к услуге" className="aspect-[1160/560] w-full rounded-2xl" />
        </Reveal>

        {/* 3. Статья */}
        <div className="mt-12 space-y-12">
          <Reveal>
            <h3 className={sub}>Подзаголовок 1</h3>
            <p className={`mt-4 ${para}`}>
              Абзац: 2–3 предложения о сиделках — кто они, какой у них опыт и как Ruta-Care их подбирает.
            </p>
          </Reveal>

          <Reveal>
            <blockquote className="border-l-4 border-primary px-6 py-2 text-center text-[24px] leading-snug text-ink md:px-12 md:text-[30px]">
              Цитата: одно-два предложения, которые стоит выделить — главная мысль об этой услуге.
            </blockquote>
          </Reveal>

          <Reveal>
            <h3 className={sub}>Подзаголовок 2</h3>
            <p className={`mt-4 ${para}`}>
              Абзац: 2–3 предложения о безопасности и спокойствии подопечного дома.
            </p>
            <p className={`mt-4 ${para}`}>Вводная строка к списку:</p>
            <ul className="mt-4 space-y-3 pl-6 text-lg text-ink">
              {listItems.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </Reveal>

          <Reveal>
            <h3 className={sub}>Подзаголовок 3</h3>
            <p className={`mt-4 ${para}`}>
              Абзац: 2–3 предложения о том, как Ruta-Care держит связь с семьёй подопечного.
            </p>
            <p className={`mt-4 ${para}`}>
              Абзац: 2–3 предложения-итог с приглашением связаться с Ruta-Care.
            </p>
          </Reveal>
        </div>

        {/* 4. Два фото рядом */}
        <div className="mt-24 grid gap-5 md:grid-cols-2">
          <Reveal y={60} duration={0.9}>
            <Photo note="Фото к услуге 1" className="aspect-[500/440] w-full rounded-xl rounded-bl-[150px]" />
          </Reveal>
          <Reveal y={60} duration={0.9} delay={0.15}>
            <Photo note="Фото к услуге 2" className="aspect-[500/440] w-full rounded-xl rounded-bl-[150px]" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
