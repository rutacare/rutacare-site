import Link from "next/link";
import Reveal from "../Reveal";
import { Eyebrow } from "../ui";

/*
  «Почему мы» на странице «О нас» (по видео):
  - светло-бежевый фон, как у блока «Призыв к действию» на главной (по просьбе владельца 30.11);
    надпись, заголовок в две строки (вторая зелёная), абзац — тёмным;
  - слева две белые карточки: иконка, заголовок, текст, ссылка со стрелкой
    (при наведении стрелка сдвигается, текст подчёркивается);
  - справа два пункта: зелёный треугольник, крупный заголовок, короткий текст;
  - всё всплывает снизу по очереди при прокрутке.
  Тексты — заглушки.
*/

const cards = [
  {
    title: "Преимущество 1",
    text: "1–2 предложения о первом преимуществе Ruta-Care.",
    link: { label: "Варианты ухода", href: "/care-options" },
    // человек с поддержкой
    icon: "M12 2a2.5 2.5 0 110 5 2.5 2.5 0 010-5zm-2 6.5h4l1 6h-2v7.5h-2V14.5H9l1-6zM7 22a5 5 0 01-.6-9.96l.3 2.02A3 3 0 1010 18.9l1.6 1.2A5 5 0 017 22z",
  },
  {
    title: "Преимущество 2",
    text: "1–2 предложения о втором преимуществе Ruta-Care.",
    link: { label: "Все услуги", href: "/#services" },
    // сердце в ладонях
    icon: "M12 6.5C10.6 4.6 7 4.8 7 8c0 2.6 3 4.7 5 6.5 2-1.8 5-3.9 5-6.5 0-3.2-3.6-3.4-5-1.5zM2 14l4 6h9l5-4-1.2-1.6L15 17H9l-3.4-5L2 14z",
  },
];

const points = [
  { title: "Пункт 1 в две строки", text: "Короткое пояснение к первому пункту." },
  { title: "Пункт 2 в две строки", text: "Короткое пояснение ко второму пункту." },
];

export default function WhyChoose() {
  return (
    <section className="bg-sand-light py-16 text-ink md:py-20">
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        <Reveal>
          <Eyebrow>Почему мы</Eyebrow>
          <h2 className="max-w-[640px] text-[38px] font-medium leading-[1.2] md:text-[48px]">
            Заголовок блока
            <br />
            <span className="text-primary">с акцентом</span>
          </h2>
          <p className="mt-6 max-w-[540px] text-lg leading-relaxed text-ink/80">
            2–3 предложения о том, почему семьи доверяют Ruta-Care заботу о близких.
          </p>
        </Reveal>

        <div className="mt-14 grid items-start gap-6 lg:grid-cols-[1fr_1fr_1.1fr] lg:gap-6">
          {cards.map((c, i) => (
            <Reveal key={c.title} y={50} duration={0.9} delay={i * 0.15}>
              <div className="h-full rounded-2xl bg-white p-7 text-ink">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor" className="text-primary" aria-hidden>
                  <path d={c.icon} />
                </svg>
                <h3 className="mt-8 text-[26px] font-medium leading-tight">{c.title}</h3>
                <p className="mt-4 text-lg leading-relaxed text-text/90">{c.text}</p>
                <Link href={c.link.href} className="group mt-6 inline-flex items-center gap-2 text-lg font-medium text-primary-dark">
                  <span className="link-line">{c.link.label}</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden>
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </Link>
              </div>
            </Reveal>
          ))}
          <div className="space-y-12 lg:pl-8 lg:pt-2">
            {points.map((p, i) => (
              <Reveal key={p.title} y={50} duration={0.9} delay={0.3 + i * 0.15}>
                <div className="flex gap-5">
                  <svg width="12" height="14" viewBox="0 0 12 14" className="mt-4 shrink-0 text-primary" aria-hidden>
                    <path d="M0 0l12 7-12 7z" fill="currentColor" />
                  </svg>
                  <div>
                    <h3 className="text-[30px] font-medium leading-tight md:text-[34px]">{p.title}</h3>
                    <p className="mt-4 text-lg leading-relaxed text-ink/80">{p.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
