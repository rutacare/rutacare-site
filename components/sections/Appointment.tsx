"use client";

import { useState } from "react";
import { Eyebrow } from "../ui";
import Reveal from "../Reveal";

/*
  Форма записи (по видео оригинала):
  - слева: надпись с зелёной точкой, крупный заголовок (вторая часть зелёная), абзац;
  - справа: поля только с нижней линией, подписи тёмные; большое поле «Сообщение»;
  - тёмная кнопка-пилюля.
  Появление (по кадрам видео):
  - надпись — просто проявляется на месте, первой;
  - заголовок — выезжает слева (~40px) и проявляется;
  - поля — в то же время чуть выезжают справа (~15px);
  - абзац — позже заголовка, выезжает слева на небольшое расстояние;
  - «Сообщение» и кнопка — когда до них доходит прокрутка, так же справа, как поля.
  Отправка на почту пока НЕ подключена — подключим, когда будет адрес.
*/

const field =
  "w-full border-0 border-b border-ink/40 bg-transparent px-7 py-4 text-lg text-ink placeholder:text-ink/80 outline-none transition-colors focus:border-primary";

// bgClass — фон блока (по умолчанию светло-бежевый; на «О нас» — светло-зелёный bg-mint)
export default function Appointment({ bgClass = "bg-sand-light" }: { bgClass?: string }) {
  const [sent, setSent] = useState(false);

  return (
    <section id="appointment" className={`${bgClass} py-16 text-ink md:py-20`}>
      <div className="mx-auto grid max-w-[1240px] gap-12 px-6 lg:grid-cols-[440px_1fr] lg:gap-12 lg:px-10">
        <div>
          <Reveal y={0} duration={0.6}>
            <Eyebrow>Запись</Eyebrow>
          </Reveal>
          <Reveal x={-40} duration={0.8} delay={0.1}>
            <h2 className="text-[38px] font-medium leading-[1.2] md:text-[52px]">
              Давайте <span className="text-primary">подберём уход вместе</span>
            </h2>
          </Reveal>
          <Reveal x={-20} duration={0.8} delay={0.6}>
            <p className="mt-10 max-w-[440px] text-lg leading-relaxed text-ink/80">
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
            <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
              <input className={field} placeholder="Имя и фамилия" name="name" />
              <input className={field} placeholder="Email" name="email" type="email" />
              <input className={field} placeholder="Телефон" name="phone" />
              <input className={field} placeholder="Поле 4 (уточним, какое нужно)" name="extra" />
            </div>
          </Reveal>
          <Reveal x={15} duration={0.8}>
            <textarea className={`${field} mt-6 block h-[154px] resize-y`} placeholder="Сообщение" name="message" />
            <button
              type="submit"
              className="mt-[60px] rounded-full bg-slate px-10 py-2.5 text-lg font-medium text-white transition-colors hover:bg-accent hover:text-ink"
            >
              Отправить
            </button>
            {sent && <p className="mt-4 text-base text-ink">Отправка на почту пока не подключена.</p>}
          </Reveal>
        </form>
      </div>
    </section>
  );
}
