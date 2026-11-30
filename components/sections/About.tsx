"use client";

import { motion } from "framer-motion";
import Photo from "../Photo";
import { Button, Eyebrow } from "../ui";

/*
  Блок «О нас»: текст слева, два наложенных вытянутых овальных фото справа.
  Эффекты замерены по кадрам видео:
  - Надпись «О нас» стоит на месте, без движения.
  - Заголовок, абзац, «Миссия» с «Ценностями» и оба фото поднимаются на 80px и проявляются за 0.7 с;
    кнопка — на 40px. Каждый элемент — сам, когда до него доходит прокрутка.
  - Светлый круг справа внизу плавает по диагонали: 3 с вправо-вниз, 3 с обратно (класс about-drift).
*/

const ease: [number, number, number, number] = [0.215, 0.61, 0.355, 1];

// Появление снизу вверх: срабатывает, когда место элемента поднялось над краем экрана примерно на 60px
function rise(y: number) {
  return {
    initial: { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: `0px 0px ${y - 60}px 0px` },
    transition: { duration: 0.7, ease },
  };
}

/*
  Форма фото замерена по видео: вытянутый «овал» с прямыми боками.
  По горизонтали скругление на всю ширину (50%), по вертикали — только часть высоты:
  у большого фото ~34%, у маленького ~29%.
*/
function Oval({
  note,
  src,
  radius,
  className,
  tint,
}: {
  note: string;
  src: string;
  radius: string;
  className: string;
  tint?: string; // цвет заглушки, чтобы две наложенные заглушки не сливались
}) {
  return (
    <motion.div
      className={`absolute ${className}`}
      {...rise(80)}
    >
      <Photo note={note} src={src} sizes="460px" className="h-full w-full" style={{ borderRadius: radius, backgroundColor: tint }} />
    </motion.div>
  );
}

// variant="page" — для страницы «О нас»: фото слева, текст справа, без кнопки и без плавающего круга.
export default function About({ variant = "home" }: { variant?: "home" | "page" }) {
  const page = variant === "page";
  return (
    <section id={page ? undefined : "about"} className={`relative overflow-hidden bg-surface pb-20 ${page ? "pt-20" : "pt-[118px]"}`}>
      {!page && <div className="about-drift pointer-events-none absolute -bottom-2 -right-[65px] h-[288px] w-[288px] rounded-full bg-mint" />}
      <div className={`relative mx-auto grid max-w-[1240px] items-start gap-16 px-6 lg:px-10 ${page ? "lg:grid-cols-[470px_1fr]" : "lg:grid-cols-[1fr_470px]"}`}>
        {/* Текст стоит вровень с верхом фото (чуть ниже, как в оригинале) */}
        <div className={`lg:pt-6 ${page ? "lg:order-2" : ""}`}>
          <Eyebrow>О нас</Eyebrow>
          <motion.div {...rise(80)}>
            <h2 className="max-w-[560px] text-[38px] font-medium leading-[1.2] text-ink md:text-[52px]">
              Заголовок о ваших <span className="text-primary">принципах</span>
            </h2>
          </motion.div>
          <motion.div {...rise(80)}>
            <p className="mt-6 max-w-[560px] text-lg leading-relaxed">
              Короткий абзац о компании: как вы работаете с подопечными и их семьями.
            </p>
          </motion.div>
          <motion.div {...rise(80)}>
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
          </motion.div>
          {!page && (
            <motion.div {...rise(40)}>
              <Button href="/about" variant="mint" className="mt-10">Подробнее о нас</Button>
            </motion.div>
          )}
        </div>

        <div className={`relative mx-auto h-[550px] w-full max-w-[466px] origin-top scale-[0.7] sm:scale-100 -mb-[165px] sm:mb-0 ${page ? "lg:order-1" : ""}`}>
          {/* Верхнее большое фото */}
          <Oval
            note="Сиделка помогает пожилой женщине дома"
            src="/photos/about-caregiver-woman.png"
            radius="50% / 34%"
            className="right-0 top-0 h-[451px] w-[326px]"
          />
          {/* Нижнее фото поменьше, поверх большого слева внизу */}
          <Oval
            note="Пожилая пара гуляет или общается"
            src="/photos/about-couple.png"
            radius="50% / 29%"
            className="left-0 top-[190px] h-[360px] w-[233px]"
            tint="var(--c-leaf)"
          />
        </div>
      </div>
    </section>
  );
}
