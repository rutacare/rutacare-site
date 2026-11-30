"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Photo from "../Photo";
import Reveal from "../Reveal";

/*
  Отзывы (по видео оригинала):
  - имя, роль и крупная цитата бирюзовым слева, фото-арка справа
    (верх — полукруг, низ — прямые углы);
  - блок появляется снизу вверх с проявлением, сначала текст и фото, потом ряд аватарок;
  - внизу три аватарки: активный автор тёмным, остальные приглушённые;
    по клику на аватарку отзыв меняется.
*/

const reviews = [1, 2, 3].map((n) => ({
  name: `Имя автора ${n}`,
  role: "Кто он (напр. сын подопечной)",
  quote: `Текст отзыва ${n}: 2–4 предложения от клиента о том, как вы помогли его семье и что ему особенно понравилось.`,
}));

export default function Testimonials() {
  const [i, setI] = useState(1);
  const r = reviews[i];

  return (
    <section className="bg-surface py-16 md:py-20">
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        <Reveal y={40}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45 }}
              className="grid items-center gap-12 lg:grid-cols-[1fr_330px] lg:gap-20"
            >
              <div>
                <h3 className="text-[30px] font-medium text-primary md:text-[34px]">{r.name}</h3>
                <div className="mt-3 text-lg text-primary">{r.role}</div>
                <p className="mt-14 max-w-[820px] text-[26px] leading-[1.55] text-primary md:text-[34px]">«{r.quote}»</p>
              </div>
              <Photo
                note="Фото автора отзыва"
                className="mx-auto aspect-[330/385] w-full max-w-[330px]"
                style={{ borderRadius: "50% 50% 0 0 / 38% 38% 0 0" }}
              />
            </motion.div>
          </AnimatePresence>
        </Reveal>

        <Reveal y={40} delay={0.15}>
          <div className="mt-16 grid gap-8 sm:grid-cols-3">
            {reviews.map((rv, idx) => (
              <div key={rv.name} className="flex items-center gap-5">
                {/* клик по фото — переключить отзыв */}
                <button onClick={() => setI(idx)} aria-label={`Показать отзыв: ${rv.name}`} className="shrink-0">
                  <Photo note="" className="h-[88px] w-[88px] rounded-full" />
                </button>
                <span>
                  {/* клик по имени — страница автора */}
                  <Link
                    href={`/author-${idx + 1}`}
                    className={`block text-[22px] font-medium transition-colors ${idx === i ? "text-ink" : "text-ink/60"}`}
                  >
                    {rv.name}
                  </Link>
                  <span className={`mt-1 block text-lg transition-colors ${idx === i ? "text-ink" : "text-text/60"}`}>
                    {rv.role}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
