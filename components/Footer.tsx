import Link from "next/link";
import Logo from "./Logo";
import Reveal from "./Reveal";

/*
  Подвал (по видео оригинала):
  - 4 колонки: о компании + контакты + соцсети / быстрые ссылки / полезные ссылки / часы работы;
  - колонки появляются по очереди слева направо (проявляются и чуть поднимаются),
    строка с копирайтом — последней;
  - ссылки, телефон и email при наведении подчёркиваются линией, которая вырастает слева направо;
  - кнопка при наведении темнеет.
*/

const quick = [
  { label: "Главная", href: "/" },
  { label: "О нас", href: "/about" },
  { label: "Цены", href: "/pricing" },
  { label: "События", href: "/events" },
];
const useful = [
  { label: "Услуги", href: "/services" },
  { label: "Варианты ухода", href: "/living-options" },
  { label: "Контакты", href: "/contact" },
  { label: "Блог", href: "/blog" },
];

function Social({ label, d }: { label: string; d: string }) {
  return (
    <a
      href="#"
      aria-label={label}
      className="flex h-12 w-12 items-center justify-center rounded-full border border-primary text-primary transition-colors duration-300 hover:border-transparent hover:bg-primary/45 hover:text-white"
    >
      <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
        <path d={d} />
      </svg>
    </a>
  );
}

function Icon({ d }: { d: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="shrink-0 text-primary" aria-hidden>
      <path d={d} />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-surface">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-6 pb-10 pt-20 md:grid-cols-2 lg:grid-cols-[1.4fr_0.6fr_0.7fr_1.2fr] lg:px-10">
        <Reveal y={20} duration={0.6}>
          <Logo size="lg" />
          <p className="mt-5 max-w-[320px] text-base leading-relaxed">
            Одно-два предложения о компании: кто вы и чем помогаете семьям.
          </p>
          <ul className="mt-6 space-y-3 text-base">
            <li className="flex items-center gap-3">
              <Icon d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2zm0 2.2l6 2v11.6l-6-2V6.2z" />
              Адрес офиса
            </li>
            <li className="flex items-center gap-3">
              <Icon d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1z" />
              <a href="#" className="link-line">Номер телефона</a>
            </li>
            <li className="flex items-center gap-3">
              <Icon d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4.2l-8 5-8-5V6l8 5 8-5z" />
              <a href="#" className="link-line">Email компании</a>
            </li>
          </ul>
          <div className="mt-7 flex gap-4">
            <Social label="Facebook" d="M14 8h3V4h-3c-2.8 0-4 1.8-4 4v2H7v4h3v8h4v-8h3l1-4h-4V8.5c0-.3.2-.5.5-.5z" />
            <Social label="Instagram" d="M12 8a4 4 0 100 8 4 4 0 000-8zm6-3H6a1 1 0 00-1 1v12a1 1 0 001 1h12a1 1 0 001-1V6a1 1 0 00-1-1zm-6 13a6 6 0 110-12 6 6 0 010 12zm5-11a1 1 0 110-2 1 1 0 010 2z" />
            <Social label="Twitter" d="M22 5.9c-.7.3-1.5.5-2.3.6.8-.5 1.5-1.3 1.8-2.2-.8.5-1.7.8-2.6 1A4 4 0 0012 8.9 11.4 11.4 0 013.4 4.6a4 4 0 001.2 5.4c-.6 0-1.3-.2-1.8-.5a4 4 0 003.2 4 4 4 0 01-1.8.1 4 4 0 003.8 2.8A8 8 0 012 18a11.4 11.4 0 0017.6-10v-.5c.9-.6 1.6-1.4 2.4-2.1z" />
            <Social label="Dribbble" d="M12 2a10 10 0 100 20 10 10 0 000-20zm6.6 4.6a8 8 0 011.4 4.6c-2-.4-4-.4-5.8-.1l-.6-1.4c2-.8 3.8-1.8 5-3.1zM12 4c2 0 3.8.7 5.2 1.9-1.1 1.2-2.7 2.1-4.6 2.8A40 40 0 009.5 4.4 8 8 0 0112 4zM7.6 5.3a38 38 0 013.1 4.2c-2.4.7-5 1-6.5 1A8 8 0 017.6 5.3zM4 12v-.1c1.8 0 4.7-.3 7.5-1.2l.6 1.2c-3.1 1-5.4 3.2-6.6 5.1A8 8 0 014 12zm8 8a8 8 0 01-4.9-1.7c1-1.8 3-3.7 5.8-4.6.8 2 1.4 4.2 1.7 5.9-.8.3-1.7.4-2.6.4zm4.4-1.4a35 35 0 00-1.6-5.4c1.6-.2 3.4-.1 5 .3a8 8 0 01-3.4 5.1z" />
          </div>
        </Reveal>

        <Reveal y={20} duration={0.6} delay={0.1}>
          <h4 className="mb-6 text-xl font-medium text-primary">Быстрые ссылки</h4>
          <ul className="space-y-3 text-base">
            {quick.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="link-line">{l.label}</Link>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal y={20} duration={0.6} delay={0.2}>
          <h4 className="mb-6 text-xl font-medium text-primary">Полезные ссылки</h4>
          <ul className="space-y-3 text-base">
            {useful.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="link-line">{l.label}</Link>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal y={20} duration={0.6} delay={0.3}>
          <h4 className="mb-6 text-xl font-medium text-primary">Часы работы</h4>
          <p className="text-base text-primary">Часы и дни работы</p>
          <p className="mt-4 max-w-[320px] text-base leading-relaxed">
            Короткий призыв связаться: 1–2 предложения о том, как вы поможете.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex rounded-full bg-primary px-8 py-2.5 text-lg font-medium text-white transition-colors hover:bg-primary-dark"
          >
            Позвонить нам
          </Link>
        </Reveal>
      </div>
      <Reveal y={20} duration={0.6} delay={0.4} className="pb-10 text-center text-sm leading-6">
        © Название компании. Все права защищены.{" "}
        <Link href="/licensing" className="link-line text-primary">
          Лицензия
        </Link>
      </Reveal>
    </footer>
  );
}
