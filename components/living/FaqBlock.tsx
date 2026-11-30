"use client";

import Link from "next/link";
import Photo from "../Photo";
import Reveal from "../Reveal";
import FaqItem from "../FaqItem";
import { Eyebrow } from "../ui";

/*
  Вопросы и ответы на странице «Варианты ухода» (по видео), кремовый фон:
  - слева фото-арка (верх — полукруг, низ со скруглёнными углами), внизу на фото
    два плавающих круга: большой зелёный и маленький персиковый;
  - справа надпись «FAQ», заголовок в две строки, абзац и белые карточки-вопросы:
    зелёный вопрос и стрелка вниз; по клику ответ раскрывается, стрелка поворачивается;
  - фото и текст всплывают снизу, вопросы появляются по очереди.
  Вопросы, ответы и фото — заглушки.
*/

const faq = [1, 2, 3, 4].map((n) => ({
  q: `Вопрос ${n}: что чаще всего спрашивают семьи?`,
  a: `Ответ ${n}: 2–3 предложения с понятным ответом на вопрос.`,
}));

export default function FaqBlock() {
  return (
    <section className="bg-surface py-16 md:py-20">
      <div className="mx-auto grid max-w-[1240px] items-start gap-14 px-6 lg:grid-cols-[400px_1fr] lg:gap-20 lg:px-10">
        <Reveal y={60} duration={1}>
          <div className="relative mx-auto w-full max-w-[400px] overflow-hidden rounded-b-2xl rounded-t-full">
            <Photo note="Фото для блока вопросов" className="aspect-[400/600] w-full" />
            <span className="float-b absolute left-[-8%] top-[76%] aspect-square w-[36%] rounded-full bg-primary" />
            <span className="float-a absolute left-[44%] top-[80%] aspect-square w-[16%] rounded-full bg-accent" />
          </div>
        </Reveal>

        <div>
          <Reveal>
            <Eyebrow>
              <Link href="/faq" className="link-line">FAQ</Link>
            </Eyebrow>
            <h2 className="text-[38px] font-medium leading-[1.2] text-ink md:text-[48px]">
              С чего <span className="text-primary">начать?</span>
            </h2>
            <p className="mt-6 max-w-[560px] text-lg leading-relaxed text-text/90">
              1–2 предложения перед вопросами: здесь ответы на то, что чаще всего спрашивают семьи.
            </p>
          </Reveal>
          <div className="mt-10 space-y-5">
            {faq.map((f, i) => (
              <FaqItem key={f.q} q={f.q} a={f.a} delay={i * 0.1} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
