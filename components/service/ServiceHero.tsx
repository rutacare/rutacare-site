"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Photo from "../Photo";
import type { Service } from "@/lib/services";

/*
  Первый блок подстраницы услуги (по видео):
  - большое фото с затемнением, левый нижний угол сильно скруглён;
  - слева на фото: надпись-категория, крупное название, строка описания.
  Появление при загрузке страницы:
  - фото проявляется из бледного и поднимается снизу (~50px);
  - затем по очереди снизу вверх появляются надпись, название и описание.
*/

const ease = [0.22, 1, 0.36, 1] as const;

export default function ServiceHero({ service }: { service: Service }) {
  const lines = [
    // Надпись «Варианты ухода» — ссылка на /care-options, как на слайдах главной; при наведении подчёркивается
    <Link key="tag" href="/care-options" className="link-line inline-block text-base md:text-lg">{service.tag}</Link>,
    <h1 key="title" className="mt-3 text-[44px] font-medium leading-[1.1] md:text-[72px]">{service.title}</h1>,
    <p key="text" className="mt-6 max-w-[640px] text-lg leading-relaxed text-white/90">{service.text}</p>,
  ];

  return (
    <section className="bg-mint pb-9 pt-2">
      <div className="mx-auto max-w-[1270px] px-6 lg:px-[25px]">
        <motion.div
          className="relative h-[460px] overflow-hidden rounded-[14px] rounded-bl-[160px] md:h-[540px] md:rounded-bl-[240px]"
          initial={{ opacity: 0.25, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease }}
        >
          <div className="absolute inset-0">
            <Photo note={service.photo} src={service.src} sizes="(max-width: 1270px) 100vw, 1220px" tone="dark" className="h-full w-full" />
          </div>
          {/* затемнение, чтобы белый текст читался */}
          <div className="absolute inset-0 bg-black/45" />
          <div className="relative flex h-full flex-col justify-center px-8 pt-16 text-white md:px-16">
            {lines.map((line, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 + i * 0.15, ease }}
              >
                {line}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
