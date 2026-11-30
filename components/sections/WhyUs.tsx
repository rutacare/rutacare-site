"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import Photo from "../Photo";
import { Eyebrow } from "../ui";
import Reveal from "../Reveal";

/*
  «Почему мы» (по видео оригинала):
  - заголовок: вторая часть светлым мятным цветом;
  - вертикальная линия по центру: тёмная основа + светлая мятная полоса,
    которая «заполняется» сверху вниз по мере прокрутки (GSAP ScrollTrigger, scrub);
  - на линии кружки с номерами; вокруг кружка линия прерывается (зазор);
  - фото: три угла слегка скруглены, один — большая дуга (у каждого фото свой угол);
  - при прокрутке снимок внутри рамки плавно увеличивается (GSAP ScrollTrigger, scrub);
  - в каждом пункте сначала проявляется текст, затем появляется кружок с номером.
*/

const items = [
  {
    title: "Преимущество 1",
    text: "3–4 предложения о первом преимуществе: например, опыт и подготовка сиделок. Почему семье это важно.",
    photo: "Сиделка и пожилая женщина вместе (планшет, книга)",
    src: "/photos/why-1-tablet.png",
    radius: "14px 33% 14px 14px / 14px 44% 14px 14px", // дуга справа сверху
  },
  {
    title: "Преимущество 2",
    text: "3–4 предложения о втором преимуществе: например, индивидуальный подход к каждому подопечному.",
    photo: "Совместное занятие, активность",
    src: "/photos/why-2-activity.png",
    radius: "33% 14px 14px 14px / 44% 14px 14px 14px", // дуга слева сверху
  },
  {
    title: "Преимущество 3",
    text: "3–4 предложения о третьем преимуществе: например, надёжность, проверенные сиделки, постоянная связь с семьёй.",
    photo: "Сиделка рядом с подопечным дома",
    src: "/photos/why-3-care.png",
    radius: "14px 14px 33% 14px / 14px 14px 44% 14px", // дуга справа снизу
  },
];

export default function WhyUs() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".why-progress",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: ".why-list", start: "top 60%", end: "bottom 60%", scrub: true },
        },
      );
      gsap.utils.toArray<HTMLElement>(".why-num").forEach((el) => {
        gsap.from(el, {
          scale: 0,
          opacity: 0,
          duration: 0.6,
          delay: 0.6,
          ease: "back.out(1.7)",
          scrollTrigger: { trigger: el, start: "top 80%" },
        });
      });
      // Фото реагирует на прокрутку: пока рамка проходит экран снизу вверх, снимок внутри неё
      // плавно увеличивается до 1.1; при прокрутке обратно — уменьшается. Сама рамка не меняется.
      gsap.utils.toArray<HTMLElement>(".why-photo").forEach((box) => {
        gsap.fromTo(
          box.querySelector("img"),
          { scale: 1 },
          {
            scale: 1.1,
            ease: "none",
            scrollTrigger: { trigger: box, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="why-us" className="bg-primary py-16 text-white md:py-20">
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        {/* Заголовок, описание и фото появляются по очереди — каждый, когда доходит до экрана:
            проявляется и чуть поднимается снизу вверх */}
        <Reveal y={30} duration={0.6}>
          <Eyebrow dot="accent">Почему мы</Eyebrow>
          <h2 className="max-w-[820px] text-[38px] font-medium leading-[1.2] md:text-[52px]">
            Заголовок о том, почему <span className="text-mint">выбирают вас</span>
          </h2>
        </Reveal>
        <Reveal y={30} duration={0.6}>
          <p className="mt-6 max-w-[560px] text-lg leading-relaxed text-white/90">
            2–3 предложения: что получает семья, когда доверяет уход за близким именно вам.
          </p>
        </Reveal>

        <div className="why-list relative mt-24">
          {/* линия: тёмная основа и светлая полоса прогресса */}
          <div className="absolute left-1/2 top-0 hidden h-full w-[3px] -translate-x-1/2 bg-ink/60 lg:block" />
          <div className="why-progress absolute left-1/2 top-0 hidden h-full w-[3px] origin-top -translate-x-1/2 bg-mint lg:block" />

          <div className="flex flex-col gap-28">
            {items.map((it, idx) => {
              const photoLeft = idx % 2 === 0;
              return (
                <div key={it.title} className="relative grid items-center gap-10 lg:grid-cols-2 lg:gap-[144px]">
                  <div className={photoLeft ? "lg:order-1" : "lg:order-2"}>
                    <Reveal y={30} duration={0.6}>
                      <Photo note={it.photo} src={it.src} sizes="(max-width: 1024px) 100vw, 512px" tone="dark" className="why-photo aspect-[512/400] w-full" style={{ borderRadius: it.radius }} />
                    </Reveal>
                  </div>
                  <div className={photoLeft ? "lg:order-2" : "lg:order-1"}>
                    <Reveal y={0} duration={1} delay={0.2}>
                      <h3 className="text-[32px] font-medium leading-tight md:text-[40px]">{it.title}</h3>
                      <p className="mt-5 text-lg leading-relaxed text-white/90">{it.text}</p>
                    </Reveal>
                  </div>
                  {/* кружок с номером; кольцо цвета фона даёт зазор в линии */}
                  <div className="why-num absolute left-1/2 top-1/2 z-10 hidden h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-2xl text-ink shadow-[0_0_0_24px_var(--c-primary)] lg:flex">
                    {idx + 1}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
