"use client";

import { motion } from "framer-motion";
import Photo from "../Photo";
import { Button } from "../ui";
import { dropRadius, useCornerSpin, type Corner } from "@/lib/useCornerSpin";

/*
  Первый экран.
  Три фото-«капли»: круг с одним острым углом.
  Пока мышка над каплей, острый угол обходит все четыре угла по кругу;
  мышку убрали — капля возвращается в исходную форму.
*/

const photos: { note: string; src: string; box: string; corner: Corner; delay: number }[] = [
  {
    note: "Крупный портрет улыбающейся пожилой женщины",
    src: "/photos/hero-woman-tea.png",
    box: "right-0 top-0 h-[300px] w-[300px]",
    corner: 2, // острый угол: правый нижний
    delay: 0.1,
  },
  {
    note: "Пожилой человек отдыхает (у окна, на природе)",
    src: "/photos/hero-caregiver-man.png",
    box: "left-0 top-[220px] h-[200px] w-[200px]",
    corner: 3, // левый нижний
    delay: 0.25,
  },
  {
    note: "Пожилая пара вместе, радостный момент",
    src: "/photos/hero-caregiver-woman.png",
    box: "right-[35px] top-[315px] h-[235px] w-[235px]",
    corner: 0, // левый верхний
    delay: 0.4,
  },
];

function Drop({ note, src, corner }: { note: string; src: string; corner: Corner }) {
  const spin = useCornerSpin(corner);
  return (
    <Photo
      note={note}
      src={src}
      className="shape h-full w-full"
      style={{ borderRadius: dropRadius(spin.corner, "12%") }}
      onMouseEnter={spin.onMouseEnter}
      onMouseLeave={spin.onMouseLeave}
    />
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      {/* декоративный круг справа снизу */}
      <div className="pointer-events-none breathe absolute -right-20 bottom-0 h-56 w-56 rounded-full bg-mint-soft" />

      <div className="relative mx-auto grid max-w-[1240px] items-center gap-12 px-6 pb-28 pt-10 lg:grid-cols-[1fr_520px] lg:px-10 lg:pb-16 lg:pt-4">
        <div>
          {/* Текст при открытии страницы выезжает слева */}
          <motion.h1
            initial={{ opacity: 0, x: -90 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-[44px] font-medium leading-[1.15] text-ink md:text-[62px]"
          >
            Главный заголовок <br className="hidden md:block" />с <span className="text-primary">Акцентом</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, x: -90 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 max-w-[420px] text-lg leading-relaxed"
          >
            Короткое описание компании: 2–3 предложения о том, что вы делаете, для кого и почему вам
            можно доверить близкого человека.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, x: -90 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Button href="/contact" variant="mint">Связаться</Button>
            <Button href="/about" variant="slate">О нас</Button>
          </motion.div>
        </div>

        <div className="relative mx-auto h-[550px] w-full max-w-[520px] origin-top scale-[0.62] sm:scale-100 -mb-[200px] sm:mb-0">
          {photos.map((p) => (
            <motion.div
              key={p.note}
              className={`absolute ${p.box}`}
              /* Капли при открытии страницы выезжают справа и вырастают */
              initial={{ opacity: 0, x: 140, scale: 0.3 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 1.2, delay: p.delay, ease: [0.22, 1, 0.36, 1] }}
            >
              <Drop note={p.note} src={p.src} corner={p.corner} />
            </motion.div>
          ))}
        </div>
      </div>

      {/* SVG-изгиб: бирюзовая «волна», переходящая в блок услуг */}
      <svg
        className="absolute -bottom-px left-0 h-[91px] w-full text-primary"
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        aria-hidden
      >
        <path d="M0 90 C 300 10, 1000 -10, 1440 60 L1440 90 Z" fill="currentColor" />
      </svg>
    </section>
  );
}
