"use client";

import { motion } from "framer-motion";
import Photo from "../Photo";
import { Button, Eyebrow } from "../ui";
import Reveal from "../Reveal";

/*
  Блок «О нас»: текст слева, два наложенных вытянутых овальных фото справа.
  - Текст появляется по частям снизу вверх.
  - Фото проявляются и поднимаются, нижнее — чуть позже верхнего.
  - Светлый круг справа внизу медленно увеличивается и уменьшается.
*/

/*
  Форма фото замерена по видео: вытянутый «овал» с прямыми боками.
  По горизонтали скругление на всю ширину (50%), по вертикали — только часть высоты:
  у большого фото ~34%, у маленького ~29%.
*/
function Oval({
  note,
  radius,
  delay,
  className,
  tint,
}: {
  note: string;
  radius: string;
  delay: number;
  className: string;
  tint?: string; // цвет заглушки, чтобы две наложенные заглушки не сливались
}) {
  return (
    <motion.div
      className={`absolute ${className}`}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <Photo note={note} className="h-full w-full" style={{ borderRadius: radius, backgroundColor: tint }} />
    </motion.div>
  );
}

export default function About() {
  return (
    <section className="relative overflow-hidden bg-surface pb-32 pt-44">
      <div className="pointer-events-none breathe absolute -right-16 bottom-16 h-56 w-56 rounded-full bg-mint-soft" />
      <div className="relative mx-auto grid max-w-[1240px] items-start gap-16 px-6 lg:grid-cols-[1fr_470px] lg:px-10">
        {/* Текст стоит вровень с верхом фото (чуть ниже, как в оригинале) */}
        <div className="lg:pt-6">
          <Reveal>
            <Eyebrow>О нас</Eyebrow>
            <h2 className="max-w-[560px] text-[38px] font-medium leading-[1.2] text-ink md:text-[52px]">
              Заголовок о ваших <span className="text-primary">принципах</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-[560px] text-lg leading-relaxed">
              Короткий абзац о компании: как вы работаете с подопечными и их семьями.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-10 grid max-w-[560px] gap-8 sm:grid-cols-2">
              <div>
                <h3 className="text-[30px] font-medium text-ink">Миссия</h3>
                <p className="mt-3 text-base leading-relaxed">2–3 предложения о миссии компании: зачем вы это делаете.</p>
              </div>
              <div>
                <h3 className="text-[30px] font-medium text-ink">Ценности</h3>
                <p className="mt-3 text-base leading-relaxed">2–3 предложения о ценностях: что для вас важно в работе.</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.3}>
            <Button href="/about" variant="mint" className="mt-10">Подробнее о нас</Button>
          </Reveal>
        </div>

        <div className="relative mx-auto h-[550px] w-full max-w-[466px] origin-top scale-[0.7] sm:scale-100 -mb-[165px] sm:mb-0">
          {/* Верхнее большое фото */}
          <Oval
            note="Сиделка помогает пожилой женщине дома"
            radius="50% / 34%"
            delay={0}
            className="right-0 top-0 h-[451px] w-[326px]"
          />
          {/* Нижнее фото поменьше, поверх большого слева внизу */}
          <Oval
            note="Пожилая пара гуляет или общается"
            radius="50% / 29%"
            delay={0.2}
            className="left-0 top-[190px] h-[360px] w-[233px]"
            tint="var(--c-leaf)"
          />
        </div>
      </div>
    </section>
  );
}
