"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Reveal from "../Reveal";

/*
  Отзывы на странице «О нас» (по видео):
  - белый фон; лента отзывов: текущий отзыв по центру слева, справа выглядывает следующий;
  - отзыв: крупная зелёная цитата с вертикальной зелёной полосой слева,
    ниже круглое фото автора, имя и подпись;
  - под лентой две стрелки-«галочки»: лента плавно сдвигается на один отзыв.
  Блок появляется снизу при прокрутке. Тексты и фото — заглушки.
*/

const reviews = [1, 2, 3, 4].map((n) => ({
  quote: `«Отзыв ${n}: 2–3 предложения от семьи подопечного — как сиделка Ruta-Care помогла и что особенно запомнилось.»`,
  name: `Имя автора ${n}`,
  role: "Кем приходится подопечному",
  photo: `Автор ${n}`,
}));

// Ширина одного отзыва и промежуток — в процентах ширины ленты
const SLIDE = 68;
const GAP = 12;

function Chevron({ dir }: { dir: "left" | "right" }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden>
      {dir === "right" ? <path d="M9 5l7 7-7 7" /> : <path d="M15 5l-7 7 7 7" />}
    </svg>
  );
}

export default function TestimonialsSlider() {
  const [i, setI] = useState(0);
  const go = (d: number) => setI((v) => (v + d + reviews.length) % reviews.length);

  return (
    <section className="overflow-hidden bg-white py-16 md:py-20">
      <Reveal y={50} duration={0.9} className="mx-auto max-w-[1240px] px-6 lg:px-16">
        <motion.div
          className="flex"
          style={{ gap: `${GAP}%` }}
          animate={{ x: `-${i * (SLIDE + GAP)}%` }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {reviews.map((r) => (
            <div key={r.name} className="shrink-0" style={{ width: `${SLIDE}%` }}>
              <blockquote className="border-l-[3px] border-primary py-3 pl-6 text-[22px] leading-[1.55] text-primary-dark md:text-[26px]">
                {r.quote}
              </blockquote>
              <div className="mt-10 flex items-center gap-4">
                <div className="h-12 w-12 shrink-0 rounded-full bg-placeholder" aria-label={r.photo} />
                <div>
                  <div className="text-xl font-medium text-ink">{r.name}</div>
                  <div className="text-base text-text/80">{r.role}</div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
        <div className="mt-10 flex justify-center gap-6 text-primary-dark" style={{ width: `${SLIDE}%` }}>
          <button onClick={() => go(-1)} aria-label="Предыдущий отзыв" className="transition-colors hover:text-accent">
            <Chevron dir="left" />
          </button>
          <button onClick={() => go(1)} aria-label="Следующий отзыв" className="transition-colors hover:text-accent">
            <Chevron dir="right" />
          </button>
        </div>
      </Reveal>
    </section>
  );
}
