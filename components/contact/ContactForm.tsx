"use client";

import { useState } from "react";
import Reveal from "../Reveal";
import { Eyebrow } from "../ui";
import { services } from "@/lib/services";

/*
  Второй блок страницы «Контакты» (по видео), кремовый фон:
  - слева белая карточка с формой: имя, email, выбор услуги, телефон, сообщение, кнопка;
  - справа надпись, заголовок с акцентом во второй строке, абзац, контакты с иконками.
  Появление при прокрутке: форма — снизу, текст — чуть справа.
  Отправка на почту пока НЕ подключена.
*/

const label = "mb-1 block text-base font-medium text-ink";
const field =
  "w-full border-0 border-b border-ink/40 bg-transparent px-2 py-3 text-base text-ink placeholder:text-ink/60 outline-none transition-colors focus:border-primary";

function Icon({ d }: { d: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="shrink-0 text-primary" aria-hidden>
      <path d={d} />
    </svg>
  );
}

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  return (
    <section className="bg-surface py-16 md:py-20">
      <div className="mx-auto grid max-w-[1240px] items-start gap-14 px-6 lg:grid-cols-[490px_1fr] lg:gap-16 lg:px-10">
        <Reveal y={50} duration={0.9}>
          <form
            className="rounded-2xl bg-white p-6 shadow-[0_10px_40px_rgba(58,61,56,0.06)] md:p-8"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <div className="grid gap-x-6 gap-y-7 sm:grid-cols-2">
              <label>
                <span className={label}>Имя</span>
                <input className={field} name="name" placeholder="Ваше имя" />
              </label>
              <label>
                <span className={label}>Email</span>
                <input className={field} name="email" type="email" placeholder="Ваш email" />
              </label>
              <label>
                <span className={label}>Услуга</span>
                <select className={`${field} cursor-pointer`} name="service" defaultValue="">
                  <option value="" disabled>
                    Выберите…
                  </option>
                  {services.map((s) => (
                    <option key={s.href} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                <span className={label}>Телефон</span>
                <input className={field} name="phone" placeholder="Ваш телефон" />
              </label>
            </div>
            <label className="mt-7 block">
              <span className={label}>Сообщение</span>
              <textarea className={`${field} h-[110px] resize-y`} name="message" placeholder="Ваше сообщение" />
            </label>
            <button
              type="submit"
              className="mt-10 rounded-full bg-slate px-9 py-2.5 text-lg font-medium text-white transition-colors hover:bg-accent hover:text-ink"
            >
              Отправить
            </button>
            {sent && <p className="mt-4 text-base text-ink">Отправка на почту пока не подключена.</p>}
          </form>
        </Reveal>

        <Reveal x={30} duration={0.9} delay={0.15}>
          <Eyebrow>Свяжитесь с нами</Eyebrow>
          <h2 className="text-[34px] font-medium leading-[1.2] text-ink md:text-[44px]">
            Заголовок блока
            <br />
            <span className="text-primary">с акцентом</span>
          </h2>
          <p className="mt-8 max-w-[560px] text-lg leading-relaxed text-text/90">
            2–3 предложения: почему семьи выбирают Ruta-Care и как мы поддерживаем их на каждом шаге.
          </p>
          <ul className="mt-8 space-y-4 text-lg text-primary-dark">
            <li className="flex items-center gap-3">
              <Icon d="M12 2a7 7 0 00-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 00-7-7zm0 9.5A2.5 2.5 0 1112 6.5a2.5 2.5 0 010 5z" />
              Адрес офиса
            </li>
            <li className="flex items-center gap-3">
              <Icon d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1z" />
              <a href="tel:+48889623970" className="link-line">+48 889 623 970</a>
            </li>
            <li className="flex items-center gap-3">
              <Icon d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4.2l-8 5-8-5V6l8 5 8-5z" />
              <a href="mailto:info@rutacare.pl" className="link-line">info@rutacare.pl</a>
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
