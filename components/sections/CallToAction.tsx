"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "@/lib/gsap";
import Photo from "../Photo";
import { Button } from "../ui";
import Reveal from "../Reveal";

/*
  Светло-бежевая полоса с призывом записаться (по видео оригинала):
  - сначала проявляется текст: заголовок, абзац, кнопка — по очереди, с лёгким подъёмом;
  - затем круглые фото заезжают с краёв экрана внутрь, по пути вырастая из маленьких до полного размера;
    верхние круги чуть раньше нижних;
  - при прокрутке круги «плавают» вверх-вниз относительно текста, каждый со своей скоростью,
    и догоняют прокрутку с плавной задержкой — после остановки ещё немного доезжают (GSAP ScrollTrigger).
*/

const circles: { pos: string; side: number; order: number; drift: number; note: string; src?: string }[] = [
  { pos: "left-[3%] top-[12%] h-[142px] w-[142px]", side: -1, order: 0, drift: 40, note: "Портрет пожилого человека", src: "/photos/cta-portrait.png" },
  { pos: "left-[11%] top-[42%] h-[89px] w-[89px]", side: -1, order: 1, drift: -30, note: "Момент ухода", src: "/photos/cta-care.png" },
  { pos: "left-[1%] bottom-[6%] h-[178px] w-[178px]", side: -1, order: 2, drift: 50, note: "Сиделка и подопечный", src: "/photos/cta-caregiver-man.png" },
  { pos: "right-[7%] top-[8%] h-[178px] w-[178px]", side: 1, order: 0, drift: 45, note: "Радостный момент", src: "/photos/cta-joy.png" },
  { pos: "right-[1%] top-[46%] h-[142px] w-[142px]", side: 1, order: 1, drift: -35, note: "Помощь дома", src: "/photos/cta-help-home.png" },
  { pos: "right-[10%] bottom-[8%] h-[89px] w-[89px]", side: 1, order: 2, drift: 30, note: "Прогулка", src: "/photos/cta-bench.png" },
];

export default function CallToAction() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".cta-float").forEach((el) => {
        const d = Number(el.dataset.drift);
        gsap.fromTo(
          el,
          { y: -d },
          {
            y: d,
            ease: "none",
            scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: 1.5 },
          },
        );
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    // Появление запускается, когда в экран попадает сам блок (круги в начале сдвинуты за его край).
    <motion.section
      ref={ref}
      className="relative overflow-hidden bg-sand-light py-32 md:py-40"
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.3 }}
    >
      {circles.map((c) => (
        <motion.div
          key={c.pos}
          className={`absolute hidden md:block ${c.pos}`}
          variants={{
            hidden: { x: c.side * 220, scale: 0.15, opacity: 0 },
            shown: {
              x: 0,
              scale: 1,
              opacity: 1,
              transition: { duration: 0.6, delay: 0.25 + c.order * 0.1, ease: [0.22, 1, 0.36, 1] },
            },
          }}
        >
          {/* внутренний слой «плавает» при прокрутке */}
          <div className="cta-float h-full w-full" data-drift={c.drift}>
            <Photo note={c.note} src={c.src} sizes="180px" className="h-full w-full rounded-full" />
          </div>
        </motion.div>
      ))}
      <div className="relative mx-auto max-w-[640px] px-6 text-center">
        <Reveal y={20} duration={0.6}>
          <h2 className="text-[40px] font-medium leading-[1.2] text-ink md:text-[62px]">
            <span className="text-primary">Акцент</span> призыв к действию
          </h2>
        </Reveal>
        <Reveal y={20} duration={0.6} delay={0.1}>
          <p className="mx-auto mt-6 max-w-[520px] text-lg leading-relaxed text-ink/80">
            1–2 предложения: пригласите связаться и узнать, как вы поможете близкому человеку.
          </p>
        </Reveal>
        <Reveal y={20} duration={0.6} delay={0.2}>
          <Button href="/contact" variant="slate" className="mt-8">Записаться</Button>
        </Reveal>
      </div>
    </motion.section>
  );
}
