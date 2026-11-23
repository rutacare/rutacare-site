"use client";

import { useState } from "react";
import { Eyebrow } from "../ui";
import Reveal from "../Reveal";

/*
  Форма записи (по видео оригинала):
  - слева: надпись с персиковой точкой, крупный заголовок (вторая часть персиковая), абзац;
  - справа: поля только с нижней линией, подписи светло-мятные; большое поле «Сообщение»;
  - мятная кнопка-пилюля.
  Появление (по кадрам видео):
  - надпись — просто проявляется на месте, первой;
  - заголовок — выезжает слева (~40px) и проявляется;
  - поля — в то же время чуть выезжают справа (~15px);
  - абзац — позже заголовка, выезжает слева на небольшое расстояние;
  - «Сообщение» и кнопка — когда до них доходит прокрутка, так же справа, как поля.
  Отправка на почту пока НЕ подключена — подключим, когда будет адрес.
*/

const field =
  "w-full border-0 border-b border-white/60 bg-transparent px-7 py-4 text-lg text-white placeholder:text-mint outline-none transition-colors focus:border-accent";

export default function Appointment() {
  const [sent, setSent] = useState(false);

  return (
    <section id="appointment" className="bg-green-dark py-24 text-white md:py-36">
      <div className="mx-auto grid max-w-[1240px] gap-12 px-6 lg:grid-cols-[440px_1fr] lg:gap-24 lg:px-10">
        <div>
          <Reveal y={0} duration={0.6}>
            <Eyebrow dot="accent">Запись</Eyebrow>
          </Reveal>
          <Reveal x={-40} duration={0.8} delay={0.1}>
            <h2 className="text-[38px] font-medium leading-[1.2] md:text-[52px]">
              Заголовок формы <span className="text-accent">с акцентом</span>
            </h2>
          </Reveal>
          <Reveal x={-20} duration={0.8} delay={0.6}>
            <p className="mt-10 max-w-[440px] text-lg leading-relaxed text-white">
              1–2 предложения: пригласите оставить заявку, и вы свяжетесь с человеком.
            </p>
          </Reveal>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <Reveal x={15} duration={0.8} delay={0.1}>
            <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
              <input className={field} placeholder="Имя и фамилия" name="name" />
              <input className={field} placeholder="Email" name="email" type="email" />
              <input className={field} placeholder="Телефон" name="phone" />
              <input className={field} placeholder="Поле 4 (уточним, какое нужно)" name="extra" />
            </div>
          </Reveal>
          <Reveal x={15} duration={0.8}>
            <textarea className={`${field} mt-10 h-[190px] resize-y`} placeholder="Сообщение" name="message" />
            <button
              type="submit"
              className="mt-16 rounded-full bg-mint px-10 py-3 text-lg font-medium text-ink transition-colors hover:bg-accent"
            >
              Отправить
            </button>
            {sent && <p className="mt-4 text-base text-accent">Отправка на почту пока не подключена.</p>}
          </Reveal>
        </form>
      </div>
    </section>
  );
}
