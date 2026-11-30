"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Photo from "../Photo";
import Reveal from "../Reveal";
import { Eyebrow } from "../ui";

/*
  «Наша команда» на странице «О нас» (по видео):
  - надпись, заголовок в две строки (вторая зелёная);
  - слева фото-арка (верх — полукруг), справа имя (зелёное), должность и крупная цитата зелёным
    (значки соцсетей у сотрудников убраны по просьбе владельца 30.11);
  - под цитатой две круглые светлые стрелки — листают сотрудников;
  - смена: старый сотрудник гаснет, новый въезжает сбоку и проявляется.
  Блок появляется снизу при прокрутке. Имена, должности, цитаты и фото — заглушки.
*/

const ease = [0.22, 1, 0.36, 1] as const;

const team = [1, 2, 3].map((n) => ({
  name: `Имя сотрудника ${n}`,
  role: "Должность",
  quote: "Цитата сотрудника: 1–2 предложения о том, почему ему важна эта работа и как он заботится о подопечных.",
  photo: `Фото сотрудника ${n}`,
}));

function Arrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden>
      {dir === "right" ? <path d="M5 12h14M13 6l6 6-6 6" /> : <path d="M19 12H5M11 6l-6 6 6 6" />}
    </svg>
  );
}

export default function TeamSlider() {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const go = (d: number) => {
    setDir(d);
    setI((v) => (v + d + team.length) % team.length);
  };
  const m = team[i];

  return (
    <section className="bg-surface py-16 md:py-20">
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        <Reveal>
          <Eyebrow>Наша команда</Eyebrow>
          <h2 className="text-[38px] font-medium leading-[1.2] text-ink md:text-[48px]">
            Заголовок о команде
            <br />
            <span className="text-primary">с акцентом</span>
          </h2>
        </Reveal>

        <Reveal y={50} duration={0.9} className="mt-14">
          <AnimatePresence mode="wait" initial={false} custom={dir}>
            <motion.div
              key={i}
              initial={{ opacity: 0, x: dir * 60 }}
              animate={{ opacity: 1, x: 0, transition: { duration: 0.6, ease } }}
              exit={{ opacity: 0, x: dir * -60, transition: { duration: 0.3 } }}
              className="grid items-start gap-12 md:grid-cols-[330px_1fr] lg:gap-20"
            >
              <Photo note={m.photo} className="aspect-[330/400] w-full max-w-[330px] rounded-t-full" />
              <div className="md:pt-2">
                <h3 className="text-[28px] font-medium text-primary-dark">{m.name}</h3>
                <p className="mt-2 text-lg text-primary-dark">{m.role}</p>
                <p className="mt-12 max-w-[560px] text-[22px] leading-[1.55] text-primary-dark md:text-[24px]">{m.quote}</p>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="mt-10 flex gap-4 md:ml-[410px] lg:ml-[410px]">
            <button onClick={() => go(-1)} aria-label="Предыдущий сотрудник" className="flex h-12 w-12 items-center justify-center rounded-full bg-mint text-primary-dark transition-colors hover:bg-primary hover:text-white">
              <Arrow dir="left" />
            </button>
            <button onClick={() => go(1)} aria-label="Следующий сотрудник" className="flex h-12 w-12 items-center justify-center rounded-full bg-mint text-primary-dark transition-colors hover:bg-primary hover:text-white">
              <Arrow dir="right" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
