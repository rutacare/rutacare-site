"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "./Reveal";

/* Карточка-вопрос (страницы «Варианты ухода» и FAQ): по клику ответ раскрывается, стрелка поворачивается.
   Карточка всплывает снизу при прокрутке. */

const ease = [0.22, 1, 0.36, 1] as const;

// Карточка-вопрос: по клику раскрывается ответ. cardClass — фон карточки, y — откуда всплывает.
// Вопрос делится по первому «: » на две части: «Вопрос 1:» — зелёная, остальное — тёмное.
// swapColors — наоборот: «Вопрос 5:» тёмная, остальное зелёное (блок «Ответы на практические вопросы» на FAQ).
export default function FaqItem({ q, a, delay, cardClass = "bg-white", y = 40, swapColors = false }: { q: string; a: string; delay: number; cardClass?: string; y?: number; swapColors?: boolean }) {
  const [open, setOpen] = useState(false);
  const cut = q.indexOf(": ");
  const head = cut >= 0 ? q.slice(0, cut + 2) : "";
  const tail = cut >= 0 ? q.slice(cut + 2) : q;
  return (
    <Reveal y={y} duration={0.7} delay={delay}>
      <div className={`rounded-2xl px-6 py-5 md:px-7 ${cardClass}`}>
        <button onClick={() => setOpen((v) => !v)} aria-expanded={open} className="flex w-full items-start justify-between gap-6 text-left">
          <span className="text-[20px] font-medium leading-snug md:text-[22px]">
            <span className={swapColors ? "text-ink" : "text-primary-dark"}>{head}</span>
            <span className={swapColors ? "text-primary-dark" : "text-ink"}>{tail}</span>
          </span>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            className={`mt-1 shrink-0 text-primary-dark transition-transform duration-300 ${open ? "rotate-180" : ""}`}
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
              <p className="pt-4 text-lg leading-relaxed text-text/90">{a}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Reveal>
  );
}

