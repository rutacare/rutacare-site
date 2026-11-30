"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Photo from "../Photo";
import Reveal from "../Reveal";
import { Eyebrow } from "../ui";

/*
  «Вакансии» на странице «О нас» (по видео):
  - зелёный фон; персиковая надпись, заголовок (вторая часть персиковая), абзац;
  - слева список вакансий: персиковый кружок-колечко, название, часы работы и занятость с иконками,
    город и круглая кнопка-стрелка, ниже строка «Описание» со стрелкой вниз —
    по клику описание раскрывается/сворачивается;
  - справа фото: верх со скруглёнными углами, низ — полукруг; на углу тёмный круг и маленький зелёный.
  Появление при прокрутке: заголовок с абзацем, затем вакансии по очереди и фото — снизу с проявлением.
  Тексты — заглушки.
*/

const ease = [0.22, 1, 0.36, 1] as const;

const jobs = [1, 2, 3].map((n) => ({
  title: `Вакансия ${n}`,
  hours: "Часы работы",
  type: "Занятость",
  city: "Город",
  text: "Описание вакансии: 2–3 предложения об обязанностях и условиях работы.",
}));

function Job({ job, delay }: { job: (typeof jobs)[number]; delay: number }) {
  const [open, setOpen] = useState(false);
  return (
    <Reveal y={50} duration={0.8} delay={delay}>
      <div className="relative pl-8">
        <span className="absolute left-0 top-[14px] h-3.5 w-3.5 rounded-full border-[3px] border-accent" />
        <h3 className="text-[28px] font-medium leading-tight md:text-[32px]">{job.title}</h3>
        <div className="mt-5 flex flex-wrap items-center gap-4 text-base text-white/90">
          <span className="flex items-center gap-2">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm1 10.4l3.5 2-1 1.7L11 13V6h2v6.4z" />
            </svg>
            {job.hours}
          </span>
          <span className="h-5 w-px bg-white/40" />
          <span className="flex items-center gap-2">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M7 2v2H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V6a2 2 0 00-2-2h-2V2h-2v2H9V2H7zm-2 8h14v10H5V10z" />
            </svg>
            {job.type}
          </span>
        </div>
        <div className="mt-6 flex items-center justify-between">
          <span className="text-[24px] font-medium">{job.city}</span>
          <Link
            href="/career"
            aria-label="Подробнее о вакансии"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/70 text-accent transition-colors hover:bg-accent hover:text-ink"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden>
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>
        <button
          onClick={() => setOpen((v) => !v)}
          className="mt-4 flex w-full items-center justify-between border-t border-white/60 pt-4 text-left text-lg font-medium"
          aria-expanded={open}
        >
          Описание
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
            aria-hidden
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1, transition: { duration: 0.4, ease } }}
              exit={{ height: 0, opacity: 0, transition: { duration: 0.3 } }}
              className="overflow-hidden"
            >
              <p className="pt-3 text-base leading-relaxed text-white/90">{job.text}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Reveal>
  );
}

export default function Positions() {
  return (
    <section className="bg-primary-dark py-16 text-white md:py-20">
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        <Reveal duration={0.9}>
          <Eyebrow dot="accent">Вакансии</Eyebrow>
          <h2 className="max-w-[560px] text-[38px] font-medium leading-[1.2] md:text-[48px]">
            Заголовок о работе <span className="text-accent">с акцентом</span>
          </h2>
          <p className="mt-8 max-w-[520px] text-lg leading-relaxed text-white/90">
            1–2 предложения для сиделок: почему стоит работать с Ruta-Care.
          </p>
        </Reveal>

        <div className="mt-14 grid items-start gap-14 lg:grid-cols-[1fr_400px] lg:gap-24">
          <div className="max-w-[540px] space-y-10">
            {jobs.map((j, i) => (
              <Job key={j.title} job={j} delay={i * 0.12} />
            ))}
          </div>
          <Reveal y={60} duration={1} delay={0.2}>
            <div className="relative mx-auto w-full max-w-[400px]">
              <Photo note="Фото для блока вакансий" tone="dark" className="aspect-[400/600] w-full rounded-t-[28px] rounded-b-full" />
              <span className="absolute -right-0 top-0 h-[120px] w-[120px] rounded-bl-full rounded-tr-[28px] bg-slate" />
              <span className="float-c absolute right-[6%] top-[17%] h-[52px] w-[52px] rounded-full bg-primary" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
