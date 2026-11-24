"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { gsap } from "@/lib/gsap";
import { dropRadius, useCornerSpin } from "@/lib/useCornerSpin";
import Photo from "../Photo";
import { Button, Eyebrow } from "../ui";
import Reveal from "../Reveal";

/*
  Блок «Услуги»: бирюзовый фон, слайдер.
  При скролле фото меняет форму: круг → арка (GSAP ScrollTrigger).
  Слайды сменяются плавным затуханием (Framer Motion).
*/

const slides = [
  {
    tag: "Категория услуги",
    title: "Услуга 1: название",
    text: "Описание услуги: 2–3 предложения о том, что входит в эту услугу и чем она помогает подопечному и его семье.",
    photo: "Сиделка и пожилая женщина общаются",
    src: "/photos/service-1-talk.png",
  },
  {
    tag: "Категория услуги",
    title: "Услуга 2: название",
    text: "Описание услуги: 2–3 предложения о том, что входит в эту услугу и чем она помогает подопечному и его семье.",
    photo: "Сиделка помогает пожилому мужчине",
    src: "/photos/service-2-garden.png",
  },
  {
    tag: "Категория услуги",
    title: "Услуга 3: название",
    text: "Описание услуги: 2–3 предложения о том, что входит в эту услугу и чем она помогает подопечному и его семье.",
    photo: "Пожилой человек улыбается в домашней обстановке",
    src: "/photos/service-3-exercise.png",
  },
];

function Arrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
      {dir === "right" ? <path d="M5 12h14M13 6l6 6-6 6" /> : <path d="M19 12H5M11 6l-6 6 6 6" />}
    </svg>
  );
}

export default function Services() {
  const [i, setI] = useState(0);
  const shapeRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const spin = useCornerSpin(2); // исходно острый угол — правый нижний

  useEffect(() => {
    const ctx = gsap.context(() => {
      // --k: 0 = круг, 1 = арка (один угол острый). Меняется при прокрутке.
      gsap.fromTo(
        shapeRef.current,
        { "--k": 0 },
        {
          "--k": 1,
          ease: "none",
          scrollTrigger: { trigger: shapeRef.current, start: "top 95%", end: "center 45%", scrub: true },
        },
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const next = () => setI((v) => (v + 1) % slides.length);
  const prev = () => setI((v) => (v - 1 + slides.length) % slides.length);
  const s = slides[i];

  return (
    <section ref={sectionRef} className="relative z-10 bg-primary pb-24 text-white">
      <div className="mx-auto max-w-[1240px] px-6 pt-20 lg:px-10">
        {/* Надпись и заголовок выезжают слева при прокрутке к блоку */}
        <Reveal x={-90} duration={1.1}>
          <Eyebrow dot="accent">Наши услуги</Eyebrow>
          <h2 className="max-w-[640px] text-[38px] font-medium leading-[1.2] md:text-[52px]">
            Заголовок блока услуг <span className="text-mint">с акцентом</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-[530px_1fr] lg:gap-16">
          {/* Наведение на фото или на стрелки — капля «крутится» */}
          <div className="relative" onMouseEnter={spin.onMouseEnter} onMouseLeave={spin.onMouseLeave}>
            <div
              ref={shapeRef}
              className="shape relative mx-auto aspect-[530/650] w-full max-w-[530px] overflow-hidden"
              style={{ borderRadius: dropRadius(spin.corner, "calc(50% - 47% * var(--k))") }}
            >
              <AnimatePresence mode="wait" initial={false}>
                {/* Смена слайда: старое фото гаснет, новое въезжает слева и открывается шторкой */}
                <motion.div
                  key={i}
                  className="absolute inset-0"
                  initial={{ opacity: 0.4, x: "-30%", clipPath: "inset(0 100% 0 0)" }}
                  animate={{ opacity: 1, x: 0, clipPath: "inset(0 0% 0 0)", transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }}
                  exit={{ opacity: 0, transition: { duration: 0.35 } }}
                >
                  <Photo note={s.photo} src={s.src} sizes="(max-width: 640px) 100vw, 530px" tone="dark" className="h-full w-full" />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="absolute left-0 top-1/2 flex -translate-x-1/3 -translate-y-1/2 flex-col gap-4">
              <button
                onClick={next}
                aria-label="Следующая услуга"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-primary transition-colors hover:bg-accent hover:text-white"
              >
                <Arrow dir="right" />
              </button>
              <button
                onClick={prev}
                aria-label="Предыдущая услуга"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-white transition-colors hover:bg-white hover:text-primary"
              >
                <Arrow dir="left" />
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            {/* Смена слайда: старый текст гаснет на месте, новый выезжает справа — навстречу фото */}
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 280 }}
              animate={{ opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }}
              exit={{ opacity: 0, transition: { duration: 0.35 } }}
            >
              {/* Надпись над названием при наведении подчёркивается */}
              <Link href="/services" className="link-line mb-4 inline-block text-base uppercase tracking-wide">
                {s.tag}
              </Link>
              {/* Название услуги при наведении становится персиковым */}
              <h3 className="text-[38px] font-medium md:text-[50px]">
                <Link href="/service-details" className="transition-colors duration-300 hover:text-accent">
                  {s.title}
                </Link>
              </h3>
              <p className="mt-5 max-w-[520px] text-lg leading-relaxed text-white/90">{s.text}</p>
              <Button href="/service-details" variant="accent" className="mt-10">Подробнее</Button>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* SVG-изгиб снизу: бирюзовый блок закругляется вниз */}
      <svg
        className="absolute -bottom-[89px] left-0 h-[90px] w-full text-primary"
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        aria-hidden
      >
        <path d="M0 0 L1440 0 C 1100 120, 300 110, 0 20 Z" fill="currentColor" />
      </svg>
    </section>
  );
}
