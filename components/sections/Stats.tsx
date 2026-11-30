"use client";

import { motion } from "framer-motion";
import Photo from "../Photo";
import { Eyebrow } from "../ui";
import Reveal from "../Reveal";

/*
  Блок с цифрами (по видео оригинала):
  - фото: три угла слегка скруглены, правый нижний — большая плавная дуга;
    при появлении фото медленно всплывает: проявляется из полной прозрачности и чуть поднимается;
  - цифры не «набегают» от нуля, а появляются готовыми: снизу вверх с проявлением,
    по рядам — сначала верхний ряд, потом нижний.
*/

const stats = [
  // Цифры — образец, не настоящие данные
  { value: "12+", label: "Подпись к цифре 1 (напр. лет опыта)" },
  { value: "345", label: "Подпись к цифре 2 (напр. семей)" },
  { value: "67", label: "Подпись к цифре 3 (напр. сиделок)" },
  { value: "89", label: "Подпись к цифре 4" },
];

export default function Stats() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto grid max-w-[1240px] items-center gap-16 px-6 lg:grid-cols-[525px_1fr] lg:gap-20 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 1.6, ease: "easeOut" }}
        >
          <Photo
            note="Сиделка гуляет с подопечным на природе"
            className="aspect-[525/500] w-full"
            style={{ borderRadius: "14px 14px 35% 14px / 14px 14px 41% 14px" }}
          />
        </motion.div>
        <div>
          <Reveal>
            <Eyebrow className="text-primary">Цифры</Eyebrow>
            <h2 className="max-w-[520px] text-[38px] font-medium leading-[1.2] text-ink md:text-[52px]">
              Заголовок о качестве вашего ухода
            </h2>
          </Reveal>
          <div className="mt-12 grid max-w-[470px] grid-cols-2 gap-x-10 gap-y-10">
            {stats.map((s, idx) => (
              <Reveal key={s.label} y={30} duration={0.8} delay={Math.floor(idx / 2) * 0.4}>
                <div className="text-[50px] font-medium leading-none text-primary md:text-[60px]">{s.value}</div>
                <div className="mt-4 text-lg text-ink">{s.label}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
