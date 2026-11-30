"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Photo from "../Photo";
import Reveal from "../Reveal";
import { Button, Eyebrow } from "../ui";
import { services } from "@/lib/services";

/*
  Блок «Наши услуги» внизу подстраницы (по видео), белый фон:
  - слева надпись и заголовок с акцентом, справа кнопка «Все услуги»;
  - три карточки с тонкими персиковыми разделителями, появляются по очереди;
  - в каждой квадратное фото со скруглёнными углами и двумя цветными кружками;
  - при наведении кружки плавно переезжают и меняют размер;
  - название при наведении становится зелёным.
  Вариант centered (страница «О нас»): надпись и заголовок по центру, без кнопки «Все услуги».
  Если услуг больше трёх — карточки листаются по три стрелками под ними
  (новые въезжают сбоку и проявляются, как в видео страницы «О нас»).
*/

type Circle = { color: string; rest: string; hover: string };

// Положение и размер кружков: rest — обычно, hover — при наведении (у каждой карточки свои).
// Классы записаны целиком, чтобы Tailwind их нашёл.
const circles: Circle[][] = [
  [
    { color: "bg-primary", rest: "left-[-14px] top-[78px] h-[66px] w-[66px]", hover: "group-hover:left-[-10px] group-hover:top-[-10px] group-hover:h-[48px] group-hover:w-[48px]" },
    { color: "bg-accent", rest: "left-[82px] top-[86px] h-[26px] w-[26px]", hover: "group-hover:left-[72px] group-hover:top-[70px] group-hover:h-[44px] group-hover:w-[44px]" },
  ],
  [
    { color: "bg-slate", rest: "left-[-6px] top-[-18px] h-[56px] w-[56px]", hover: "group-hover:left-[-12px] group-hover:top-[64px] group-hover:h-[66px] group-hover:w-[66px]" },
    { color: "bg-primary", rest: "left-[8px] top-[52px] h-[22px] w-[22px]", hover: "group-hover:left-[48px] group-hover:top-[96px] group-hover:h-[24px] group-hover:w-[24px]" },
  ],
  [
    { color: "bg-slate", rest: "left-[82px] top-[46px] h-[24px] w-[24px]", hover: "group-hover:left-[14px] group-hover:top-[14px] group-hover:h-[30px] group-hover:w-[30px]" },
    { color: "bg-accent", rest: "left-[60px] top-[80px] h-[58px] w-[58px]", hover: "group-hover:left-[78px] group-hover:top-[-14px] group-hover:h-[50px] group-hover:w-[50px]" },
  ],
];

const PER_PAGE = 3;

function Arrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden>
      {dir === "right" ? <path d="M5 12h14M13 6l6 6-6 6" /> : <path d="M19 12H5M11 6l-6 6 6 6" />}
    </svg>
  );
}

export default function ServiceList({ centered = false }: { centered?: boolean }) {
  const pages = Math.ceil(services.length / PER_PAGE);
  const [page, setPage] = useState(0);
  const [dir, setDir] = useState(1);
  const go = (d: number) => {
    setDir(d);
    setPage((p) => (p + d + pages) % pages);
  };
  const shown = services.slice(page * PER_PAGE, page * PER_PAGE + PER_PAGE);

  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        {centered ? (
          <Reveal className="text-center">
            <Eyebrow className="justify-center">Наши услуги</Eyebrow>
            <h2 className="text-[38px] font-medium leading-[1.2] text-ink md:text-[48px]">
              Заголовок блока услуг <span className="text-primary">с акцентом</span>
            </h2>
          </Reveal>
        ) : (
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <Reveal>
              <Eyebrow>Наши услуги</Eyebrow>
              <h2 className="max-w-[560px] text-[38px] font-medium leading-[1.2] text-ink md:text-[48px]">
                Заголовок блока услуг <span className="text-primary">с акцентом</span>
              </h2>
            </Reveal>
            <Reveal delay={0.15}>
              <Button href="/#services" variant="primary">Все услуги</Button>
            </Reveal>
          </div>
        )}

        <div className="mt-12 overflow-hidden">
          <AnimatePresence mode="wait" initial={false} custom={dir}>
            <motion.div
              key={page}
              custom={dir}
              initial={{ opacity: 0, x: dir * 80 }}
              animate={{ opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }}
              exit={{ opacity: 0, x: dir * -80, transition: { duration: 0.3 } }}
              className="grid gap-10 md:grid-cols-3 md:gap-0"
            >
              {shown.map((s, i) => (
                <Reveal key={s.href} y={40} delay={i * 0.15} className={i > 0 ? "md:border-l md:border-accent/50 md:pl-8" : "md:pr-8"}>
                  <Link href={s.href} className="group block md:pr-6">
                    <div className="relative h-[130px] w-[130px] overflow-hidden rounded-[22px]">
                      <Photo note="Миниатюра" className="h-full w-full" />
                      {circles[i % circles.length].map((c, k) => (
                        <span
                          key={k}
                          className={`absolute rounded-full transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${c.color} ${c.rest} ${c.hover}`}
                        />
                      ))}
                    </div>
                    <h3 className="mt-8 text-[28px] font-medium text-ink transition-colors duration-300 group-hover:text-primary">
                      {s.title}
                    </h3>
                    <p className="mt-4 text-lg leading-relaxed text-text/90">{s.text}</p>
                  </Link>
                </Reveal>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {pages > 1 && (
          <div className="mt-10 flex justify-center gap-4">
            <button onClick={() => go(-1)} aria-label="Предыдущие услуги" className="flex h-12 w-12 items-center justify-center rounded-full bg-mint text-primary-dark transition-colors hover:bg-primary hover:text-white">
              <Arrow dir="left" />
            </button>
            <button onClick={() => go(1)} aria-label="Следующие услуги" className="flex h-12 w-12 items-center justify-center rounded-full bg-mint text-primary-dark transition-colors hover:bg-primary hover:text-white">
              <Arrow dir="right" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
