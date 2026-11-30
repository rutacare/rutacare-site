import Photo from "../Photo";
import Reveal from "../Reveal";

/*
  Сетка карточек на странице «Варианты ухода» (по видео), кремовый фон:
  - сверху заголовок в две строки (вторая часть зелёная);
  - 6 карточек, по 3 в ряд: фото со скруглёнными углами и двумя цветными кружками,
    зелёная надпись-категория, название, текст, ссылка со стрелкой;
  - при наведении на карточку кружки на фото плавно переезжают и меняют размер,
    название становится зелёным, стрелка у ссылки сдвигается вправо;
  - карточки всплывают снизу при прокрутке, в каждом ряду — по очереди слева направо.
  Всё — заглушки (тексты, фото, ссылки). Потом часть карточек можно спрятать или удалить.
*/

// Фото первого ряда — бывшие фото слайдов «Наши услуги» (30.11); второй ряд пока заглушки.
const firstRowPhotos = ["/photos/service-1-talk.png", "/photos/service-2-garden.png", "/photos/service-3-exercise.png"];

const cards = [1, 2, 3, 4, 5, 6].map((n) => ({
  tag: "Категория",
  title: `Вариант ухода ${n}`,
  text: "1–2 предложения о том, что входит в этот вариант ухода.",
  photo: `Фото варианта ухода ${n}`,
  src: firstRowPhotos[n - 1] as string | undefined,
  href: "#", // заглушка — куда вести, решим позже
}));

// Кружки на фото: положение в процентах от фото; rest — обычно, hover — при наведении.
// Классы записаны целиком, чтобы Tailwind их нашёл.
const circles = [
  [
    { color: "bg-primary", rest: "left-[-8%] top-[62%] w-[34%]", hover: "group-hover:left-[-6%] group-hover:top-[-14%] group-hover:w-[26%]" },
    { color: "bg-accent", rest: "left-[50%] top-[70%] w-[14%]", hover: "group-hover:left-[70%] group-hover:top-[58%] group-hover:w-[24%]" },
  ],
  [
    { color: "bg-slate", rest: "left-[78%] top-[34%] w-[14%]", hover: "group-hover:left-[6%] group-hover:top-[60%] group-hover:w-[30%]" },
    { color: "bg-accent", rest: "left-[86%] top-[66%] w-[22%]", hover: "group-hover:left-[72%] group-hover:top-[-10%] group-hover:w-[20%]" },
  ],
  [
    { color: "bg-slate", rest: "left-[-6%] top-[-18%] w-[30%]", hover: "group-hover:left-[60%] group-hover:top-[64%] group-hover:w-[30%]" },
    { color: "bg-primary", rest: "left-[12%] top-[38%] w-[14%]", hover: "group-hover:left-[84%] group-hover:top-[10%] group-hover:w-[12%]" },
  ],
];

export default function OptionsGrid() {
  return (
    <section className="bg-surface py-16 md:py-20">
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        <Reveal>
          <h2 className="max-w-[640px] text-[38px] font-medium leading-[1.2] text-ink md:text-[48px]">
            Заголовок блока <span className="text-primary">с акцентом</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {cards.map((c, i) => (
            <Reveal key={c.title} y={50} duration={0.8} delay={(i % 3) * 0.15}>
              <div className="group block">{/* ссылка карточки спрятана — сделаем позже (href в cards) */}
                <div className="relative aspect-[300/200] overflow-hidden rounded-2xl">
                  <Photo note={c.photo} src={c.src} sizes="(max-width: 768px) 100vw, 400px" className="h-full w-full" />
                  {circles[i % circles.length].map((ci, k) => (
                    <span
                      key={k}
                      className={`absolute aspect-square rounded-full transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${ci.color} ${ci.rest} ${ci.hover}`}
                    />
                  ))}
                </div>
                {/* Надпись-категория спрятана по просьбе владельца 30.11 — вернуть, когда понадобится:
                <div className="mt-6 text-sm font-medium uppercase tracking-wide text-primary-dark">{c.tag}</div> */}
                <h3 className="mt-6 text-[26px] font-medium text-ink transition-colors duration-300 group-hover:text-primary">
                  {c.title}
                </h3>
                <p className="mt-3 text-lg leading-relaxed text-text/90">{c.text}</p>
                {/* «Подробнее» — пока никуда не ведёт, куда вести — решим позже */}
                <span className="mt-6 inline-flex items-center gap-2 text-lg font-medium text-primary-dark">
                  <span className="link-line">Подробнее</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden>
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
