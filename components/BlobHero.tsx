"use client";

import { motion } from "framer-motion";
import Photo from "./Photo";
import { Button, Eyebrow } from "./ui";

/*
  Первый блок с фото в фигуре-«облаке» (страницы «Контакты» и «О нас», по видео):
  - светло-зелёный фон; слева надпись (не везде), заголовок в две строки (первая зелёная), абзац,
    иногда кнопка;
  - справа фото в фигуре-«облаке» из нескольких слившихся кругов;
  - внутри облака три цветных кружка медленно плавают туда-обратно (классы float-a/b/c).
  Появление при загрузке: текст выезжает слева, фото — справа.
*/

const ease = [0.22, 1, 0.36, 1] as const;

// Облако = объединение кругов. Размер блока 380×295, поэтому круг радиуса r
// в долях блока — эллипс rx = r/380, ry = r/295.
export type Circle = [number, number, number]; // центр x, центр y, радиус — в пикселях блока W×H
export type Dot = { cls: string; float: string; left: string; top: string; width: string }; // плавающий кружок

const W = 380;
const H = 295;
const blob: Circle[] = [
  [210, 65, 65], // верхний круг
  [90, 85, 43], // левый верхний
  [325, 130, 55], // правый
  [195, 165, 100], // середина
  [140, 210, 85], // низ
  [45, 200, 45], // левый край
  [270, 225, 40], // правый низ
  // промежуточные круги — чтобы края облака сливались плавно
  [140, 125, 70],
  [255, 145, 80],
  [95, 160, 60],
  [230, 100, 60],
];

// Плавающие кружки обычного «облака»
const cloudDots: Dot[] = [
  { cls: "bg-accent", float: "float-a", left: "16%", top: "18%", width: "16%" },
  { cls: "bg-primary", float: "float-b", left: "13%", top: "70%", width: "24%" },
  { cls: "bg-slate", float: "float-c", left: "70%", top: "60%", width: "13%" },
];

export default function BlobHero({
  clipId,
  eyebrow,
  accent,
  accentOneLine = false,
  rest,
  text,
  button,
  photoNote,
  shape = { w: W, h: H, circles: blob, dots: cloudDots },
}: {
  clipId: string; // уникальное имя фигуры на странице
  eyebrow?: string;
  accent: string; // первая (зелёная) строка заголовка
  accentOneLine?: boolean; // первая строка без переноса (от планшета и шире), например на FAQ
  rest: string; // вторая строка заголовка
  text: string;
  button?: { label: string; href: string };
  photoNote: string;
  shape?: { w: number; h: number; circles: Circle[]; dots: Dot[] }; // своя фигура (например, на странице FAQ)
}) {
  return (
    <>
      <svg width="0" height="0" className="absolute" aria-hidden>
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            {shape.circles.map(([cx, cy, r], i) => (
              <ellipse key={i} cx={cx / shape.w} cy={cy / shape.h} rx={r / shape.w} ry={r / shape.h} />
            ))}
          </clipPath>
        </defs>
      </svg>

      <div className="mx-auto grid max-w-[1240px] items-center gap-14 px-6 lg:grid-cols-[1fr_570px] lg:px-10">
        <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, ease }}>
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h1 className="text-[40px] font-medium leading-[1.15] text-ink md:text-[52px]">
            <span className={`text-primary ${accentOneLine ? "md:whitespace-nowrap" : ""}`}>{accent}</span>
            <br />
            {rest}
          </h1>
          <p className="mt-8 max-w-[480px] text-lg leading-relaxed text-text/90">{text}</p>
          {button && (
            <Button href={button.href} variant="slate" className="mt-12">
              {button.label}
            </Button>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease }}
          className="relative mx-auto w-full max-w-[570px]"
          style={{ clipPath: `url(#${clipId})`, aspectRatio: `${shape.w} / ${shape.h}` }}
        >
          <Photo note={photoNote} className="h-full w-full" />
          {/* Плавающие кружки (положение и размер — в долях фигуры) */}
          {shape.dots.map((d, i) => (
            <span key={i} className={`${d.float} absolute rounded-full ${d.cls}`} style={{ left: d.left, top: d.top, width: d.width, aspectRatio: "1" }} />
          ))}
        </motion.div>
      </div>
    </>
  );
}
