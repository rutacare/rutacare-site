// Меню сайта и список страниц-заготовок («Страница в разработке»).
// Главная — "/", остальные пока пустые.

export type NavLink = { label: string; href: string };
// shift — на сколько пикселей вправо сдвинуто выпадающее окошко
export type NavItem = { label: string; href?: string; children?: NavLink[]; shift?: number };

export const pages: NavLink[] = [
  { label: "Главная 1", href: "/" },
  { label: "Главная 2", href: "/home-2" },
  { label: "Главная 3", href: "/home-3" },
  { label: "О нас", href: "/about" },
  { label: "Услуги", href: "/services" },
  { label: "Детали услуги", href: "/service-details" },
  { label: "Команда", href: "/team" },
  { label: "Детали сотрудника", href: "/team-details" },
  { label: "Варианты ухода", href: "/care-options" },
  { label: "Отзывы", href: "/testimonials" },
  { label: "Карьера", href: "/career" },
  { label: "Детали вакансии", href: "/career-details" },
  { label: "Контакты", href: "/contact" },
  { label: "Цены", href: "/pricing" },
  { label: "События", href: "/events" },
  { label: "Детали события", href: "/event-details" },
  { label: "Портфолио", href: "/portfolio" },
  { label: "FAQ", href: "/faq" },
  { label: "Блог", href: "/blog" },
  { label: "Статья блога", href: "/blog-details" },
  { label: "Магазин", href: "/shop" },
  { label: "Товар", href: "/shop-details" },
  { label: "Стайлгайд", href: "/style-guide" },
  { label: "404", href: "/404-page" },
  { label: "Корзина", href: "/cart" },
];

// Страницы авторов отзывов (в меню не показываются)
export const authorPages: NavLink[] = [
  { label: "Автор отзыва 1", href: "/author-1" },
  { label: "Автор отзыва 2", href: "/author-2" },
  { label: "Автор отзыва 3", href: "/author-3" },
];

// Подстраницы услуг (в меню «Услуги»)
export const servicePages: NavLink[] = [
  { label: "Пакет Light", href: "/service-1" },
  { label: "Пакет Light Plus", href: "/service-2" },
  { label: "Пакет Maximum", href: "/service-3" },
  { label: "Пакет Max Plus", href: "/service-4" },
];

// Страница «Принципы» (в меню не показывается)
export const principlesPage: NavLink = { label: "Принципы", href: "/principles" };

const p = (href: string) => pages.find((x) => x.href === href)!;

export const nav: NavItem[] = [
  { label: "О нас", href: "/about" }, // без выпадающего списка — сразу на страницу «О нас»
  { label: "Услуги", href: "/#services", children: [...servicePages, p("/care-options")], shift: 20 },
  { label: "Принципы и ценности", href: "/#about" },
  { label: "Почему мы", href: "/#why-us" }, // ведёт к блоку на главной; «Портфолио» из меню убрано 30.11
];

// Мобильное меню строится из nav (как шапка на компьютере) — отдельного списка страниц для него нет.

// Слаги всех страниц-заготовок (кроме главной)
// Прочие страницы вне меню
export const extraPages: NavLink[] = [{ label: "Лицензия", href: "/licensing" }];

// Подстраницы услуг — настоящие страницы (app/service-1…4), не заготовки
// «Контакты», «О нас», «Варианты ухода», FAQ — настоящие страницы (app/contact, app/about, app/care-options, app/faq), не заготовки
export const stubPages = [...pages, ...authorPages, principlesPage, ...extraPages].filter((x) => x.href !== "/" && x.href !== "/contact" && x.href !== "/about" && x.href !== "/care-options" && x.href !== "/faq");
export const stubSlugs = stubPages.map((x) => x.href.slice(1));
