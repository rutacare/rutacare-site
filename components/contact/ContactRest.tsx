import Photo from "../Photo";
import Reveal from "../Reveal";
import { Eyebrow } from "../ui";

/*
  Нижние блоки страницы «Контакты» (по видео):
  1. Тёмный блок: надпись, заголовок с акцентом, абзац по центру; три карточки
     (иконка, название, текст, ссылка со стрелкой). Карточки всплывают по очереди.
  2. «Наши офисы»: надпись, заголовок с акцентом, две карточки «фото + город и адрес».
     Надпись проявляется, затем заголовок, затем карточки всплывают по очереди.
  Тексты, ссылки и фото — заглушки.
*/

function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

const icons = [
  // дом
  "M12 3l9 7.5V21h-6v-6H9v6H3V10.5L12 3z",
  // документ с плюсом
  "M6 2h9l5 5v15H6V2zm5 9v3H8v2h3v3h2v-3h3v-2h-3v-3h-2z",
  // человек
  "M12 12a5 5 0 100-10 5 5 0 000 10zm0 2c-5 0-9 2.5-9 6v2h18v-2c0-3.5-4-6-9-6z",
];

const cards = [1, 2, 3].map((n) => ({
  title: `Пункт ${n}`,
  text: "1–2 предложения о том, что входит в этот пункт.",
  link: `Ссылка ${n}`,
}));

const offices = [
  { city: "Город 1", photo: "Фото города 1", left: true },
  { city: "Город 2", photo: "Фото города 2", left: false },
];

export default function ContactRest() {
  return (
    <>
      {/* 1. Тёмный блок с тремя карточками */}
      <section className="bg-slate py-16 text-white md:py-20">
        <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
          <Reveal className="text-center">
            <Eyebrow dot="white" className="justify-center">Почему мы</Eyebrow>
            <h2 className="text-[34px] font-medium leading-[1.2] md:text-[48px]">
              Заголовок блока <span className="text-mint">с акцентом</span>
            </h2>
            <p className="mx-auto mt-4 max-w-[640px] text-lg leading-relaxed text-white/90">
              1–2 предложения о том, что получает каждая семья, которая обращается в Ruta-Care.
            </p>
          </Reveal>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {cards.map((c, i) => (
              <Reveal key={c.title} y={50} duration={0.9} delay={i * 0.15}>
                <div className="h-full rounded-2xl bg-surface p-7 text-ink">
                  <svg width="38" height="38" viewBox="0 0 24 24" fill="currentColor" className="text-primary" aria-hidden>
                    <path d={icons[i]} />
                  </svg>
                  <h3 className="mt-6 text-[28px] font-medium">{c.title}</h3>
                  <p className="mt-4 text-lg leading-relaxed text-text/90">{c.text}</p>
                  <a href="#" className="group mt-6 inline-flex items-center gap-2 text-lg font-medium text-primary-dark">
                    <span className="link-line">{c.link}</span>
                    <Arrow />
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Наши офисы */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
          <Reveal y={0} duration={0.6}>
            <Eyebrow>Наши офисы</Eyebrow>
          </Reveal>
          <Reveal delay={0.2}>
            <h2 className="text-[34px] font-medium leading-[1.2] text-ink md:text-[48px]">
              Заголовок <span className="text-primary">с акцентом</span>
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {offices.map((o, i) => (
              <Reveal key={o.city} y={50} duration={0.9} delay={0.3 + i * 0.15}>
                <div className={`flex overflow-hidden rounded-2xl bg-mint-soft ${o.left ? "" : "flex-row-reverse"}`}>
                  <Photo note={o.photo} className="aspect-[200/220] w-[40%] shrink-0" />
                  <div className="flex flex-col justify-center p-6 md:p-8">
                    <h3 className="text-[30px] font-medium text-ink">{o.city}</h3>
                    <p className="mt-4 text-lg leading-snug text-primary-dark">Адрес офиса</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
