import Image from "next/image";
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
  { label: "О нас", href: "/about" },
  { label: "Контакты", href: "/contact" },
];
const useful = [
  { label: "Услуги", href: "/#services" }, // к блоку «Наши услуги» на главной, как в шапке
  { label: "Варианты ухода", href: "/care-options" },
  { label: "FAQ", href: "/faq" },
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
      <div className="mx-auto grid max-w-[1240px] gap-10 px-6 pb-10 pt-20 md:grid-cols-2 lg:grid-cols-[repeat(4,auto)] lg:justify-between lg:px-10">
        <Reveal y={20} duration={0.6}>
          <Logo size="lg" />
          <p className="mt-[22px] max-w-[310px] text-base leading-6">
            Одно-два предложения о компании: кто вы и чем помогаете семьям.
          </p>
          <ul className="mt-[30px] space-y-4 text-base">
            <li className="flex items-center gap-3">
              <Icon d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2zm0 2.2l6 2v11.6l-6-2V6.2z" />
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
          <div className="mt-8 flex gap-5">
            <Social label="Facebook" d="M14 8h3V4h-3c-2.8 0-4 1.8-4 4v2H7v4h3v8h4v-8h3l1-4h-4V8.5c0-.3.2-.5.5-.5z" />
            <Social label="Instagram" d="M12 8a4 4 0 100 8 4 4 0 000-8zm6-3H6a1 1 0 00-1 1v12a1 1 0 001 1h12a1 1 0 001-1V6a1 1 0 00-1-1zm-6 13a6 6 0 110-12 6 6 0 010 12zm5-11a1 1 0 110-2 1 1 0 010 2z" />
          </div>
        </Reveal>

        <Reveal y={20} duration={0.6} delay={0.1}>
          <h4 className="mb-[22px] flex h-14 items-center whitespace-nowrap text-xl font-medium text-primary">Быстрые ссылки</h4>
          <ul className="space-y-4 text-base">
            {quick.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="link-line">{l.label}</Link>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal y={20} duration={0.6} delay={0.2}>
          <h4 className="mb-[22px] flex h-14 items-center whitespace-nowrap text-xl font-medium text-primary">Полезные ссылки</h4>
          <ul className="space-y-4 text-base">
            {useful.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="link-line">{l.label}</Link>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal y={20} duration={0.6} delay={0.3}>
          {/* Текст — на уровне первых ссылок («Главная», «Услуги»); пустой блок сверху = высота заголовков соседних колонок.
              Кнопка — ниже, на уровне кружков Facebook / Instagram в левой колонке (на компьютере). */}
          <div className="mb-[22px] hidden h-14 lg:block" />
          <p className="max-w-[300px] text-base leading-6">
            Короткий призыв связаться: 1–2 предложения о том, как вы поможете.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex whitespace-nowrap rounded-full bg-primary px-10 py-2.5 text-lg font-medium text-white transition-colors hover:bg-primary-dark lg:mt-[163px]"
          >
            Позвони нам сегодня
          </Link>
        </Reveal>
      </div>
      <Reveal y={20} duration={0.6} delay={0.4} className="flex items-center justify-center gap-2 pb-10 text-sm leading-6">
        {/* знак без надписи — слой Dark_icon из мастер-файла логотипа */}
        <Image src="/logo/ruta-care-icon-dark.svg" alt="" width={25} height={24} />
        RutaCare 2026
      </Reveal>
    </footer>
  );
}
