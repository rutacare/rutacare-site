"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Photo from "../Photo";
import { Button, Eyebrow } from "../ui";

/*
  Тёмный призыв связаться на странице «О нас» (по видео):
  - тёмный фон; слева персиковая надпись, заголовок (вторая строка персиковая), абзац, персиковая кнопка;
  - справа фото в фигуре из кругов: большой круг сверху, маленькие сверху справа и слева,
    крупное «облако» внизу;
  - внутри фигуры цветные круги медленно плавают (персиковый, зелёный, светлый).
  Появление при прокрутке: текст выезжает слева, фигура — справа.
*/

const ease = [0.22, 1, 0.36, 1] as const;

// Фигура из кругов в блоке 330×320 (круг радиуса r → эллипс r/330 × r/320)
const W = 330;
const H = 320;
const shape: [number, number, number][] = [
  [128, 78, 72], // большой круг сверху
  [262, 60, 38], // маленький сверху справа
  [30, 160, 27], // маленький слева
  // нижнее «облако»
  [200, 215, 95],
  [270, 170, 52],
  [110, 240, 72],
  [240, 270, 55],
  [150, 195, 60],
];

// button — куда ведёт персиковая кнопка (по умолчанию к форме записи на этой же странице).
// light — светло-зелёный вариант (как первый блок страницы «О нас»): тёмный текст, зелёный акцент.
export default function AboutCta({
  button = { label: "Записаться", href: "#appointment" },
  light = false,
  eyebrowHref,
}: {
  button?: { label: string; href: string };
  light?: boolean;
  eyebrowHref?: string; // если задан — надпись «Связаться» над заголовком становится ссылкой
}) {
  return (
    <section className={`overflow-hidden py-16 md:py-20 ${light ? "bg-mint text-ink" : "bg-slate text-white"}`}>
      <svg width="0" height="0" className="absolute" aria-hidden>
        <defs>
          <clipPath id="about-cta-blob" clipPathUnits="objectBoundingBox">
            {shape.map(([cx, cy, r], i) => (
              <ellipse key={i} cx={cx / W} cy={cy / H} rx={r / W} ry={r / H} />
            ))}
          </clipPath>
        </defs>
      </svg>

      <div className="mx-auto grid max-w-[1240px] items-center gap-14 px-6 lg:grid-cols-[1fr_480px] lg:px-10">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, ease }}
        >
          <Eyebrow dot={light ? "primary" : "accent"}>
            {eyebrowHref ? <Link href={eyebrowHref} className="link-line">Связаться</Link> : "Связаться"}
          </Eyebrow>
          <h2 className="text-[38px] font-medium leading-[1.2] md:text-[48px]">
            Заголовок призыва
            <br />
            <span className={light ? "text-primary" : "text-accent"}>с акцентом</span>
          </h2>
          <p className={`mt-8 max-w-[520px] text-lg leading-relaxed ${light ? "text-text/90" : "text-white/90"}`}>
            2–3 предложения: пригласите связаться и рассказать о подопечном — вы подберёте сиделку.
          </p>
          <Button href={button.href} variant="accent" className="mt-12">
            {button.label}
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, ease }}
          className="relative mx-auto aspect-[330/320] w-full max-w-[480px]"
          style={{ clipPath: "url(#about-cta-blob)" }}
        >
          <Photo note="Фото для призыва" tone={light ? "light" : "dark"} className="h-full w-full" />
          <span className="float-a absolute rounded-full bg-accent" style={{ left: "17%", top: "-14%", width: "44%", aspectRatio: "1" }} />
          <span className="float-c absolute rounded-full bg-primary" style={{ left: "78%", top: "6%", width: "18%", aspectRatio: "1" }} />
          <span className="float-b absolute rounded-full bg-mint" style={{ left: "-2%", top: "70%", width: "28%", aspectRatio: "1" }} />
        </motion.div>
      </div>
    </section>
  );
}
