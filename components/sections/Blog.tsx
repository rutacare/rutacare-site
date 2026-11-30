import Link from "next/link";
import Photo from "../Photo";
import { Eyebrow } from "../ui";
import Reveal from "../Reveal";

/*
  Блок блога (по видео оригинала):
  - заголовок по центру;
  - слева: поле поиска (пилюля с рамкой), бирюзовая кнопка «Поиск», категории с треугольниками;
  - справа: главная статья (фото + текст рядом) и две статьи ниже;
  - у фото скруглены левый верхний и правый нижний углы (правый нижний — сильнее);
  - при наведении на заголовок статьи он становится бирюзовым;
  - при наведении на фото оно приближается внутри рамки (~10%);
  - подпись категории над заголовком — ссылка; при наведении под ней слева направо
    вырастает плотная линия вплотную под буквами;
  - категории слева при наведении становятся тёмными (текст и треугольник);
  - всё появляется снизу вверх с проявлением, по очереди.
*/

function Author() {
  return (
    <div className="mt-7 flex items-center gap-4">
      <Photo note="" className="h-14 w-14 rounded-full" />
      <div className="text-lg leading-snug text-ink">
        Имя автора
        <div className="text-base text-text">Дата публикации</div>
      </div>
    </div>
  );
}

const mainRadius = "48px 0 72px 0";
const smallRadius = "32px 0 64px 0";

export default function Blog() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        <Reveal className="text-center">
          <Eyebrow className="justify-center text-primary">Из блога</Eyebrow>
          <h2 className="text-[38px] font-medium leading-[1.2] text-ink md:text-[52px]">
            Заголовок блога <span className="text-primary">с акцентом</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-[360px_1fr] lg:gap-16">
          <Reveal>
            <form className="flex flex-col items-start gap-5" action="/blog">
              <input
                type="text"
                placeholder="Введите слово для поиска"
                className="w-full rounded-full border border-ink/20 px-6 py-3.5 text-lg outline-none transition-colors focus:border-primary"
              />
              <button className="rounded-full bg-primary px-10 py-3 text-lg text-white transition-colors hover:bg-primary-dark">
                Поиск
              </button>
            </form>
            <h3 className="mt-12 text-[30px] font-medium text-ink">Категории блога</h3>
            <ul className="mt-6 space-y-4 text-lg text-primary">
              {["Категория 1", "Категория 2", "Категория 3"].map((c) => (
                <li key={c}>
                  <Link href="/blog" className="flex items-center gap-3 transition-colors duration-300 hover:text-ink">
                    <svg width="10" height="12" viewBox="0 0 10 12" fill="currentColor" aria-hidden>
                      <path d="M0 0l10 6-10 6z" />
                    </svg>
                    {c}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          <div>
            <Reveal>
              <div className="grid gap-8 md:grid-cols-[1.45fr_1fr]">
                <Link href="/blog-details" className="group block overflow-hidden" style={{ borderRadius: mainRadius }}>
                  <div className="transition-transform duration-500 ease-out group-hover:scale-110">
                    <Photo note="Главное фото статьи" className="aspect-[490/415] w-full" />
                  </div>
                </Link>
                <div>
                  <Link href="/blog" className="link-line text-base uppercase text-primary">
                    Категория
                  </Link>
                  <h3 className="mt-3 text-[32px] font-medium leading-tight text-ink md:text-[40px]">
                    <Link href="/blog-details" className="transition-colors duration-300 hover:text-primary">
                      Заголовок главной статьи
                    </Link>
                  </h3>
                  <p className="mt-5 text-lg leading-relaxed">1–2 предложения: о чём статья.</p>
                  <Author />
                </div>
              </div>
            </Reveal>

            <div className="mt-14 grid gap-8 md:grid-cols-2">
              {[1, 2].map((n) => (
                <Reveal key={n} delay={n * 0.1}>
                  <Link href="/blog-details" className="group block overflow-hidden" style={{ borderRadius: smallRadius }}>
                    <div className="transition-transform duration-500 ease-out group-hover:scale-110">
                      <Photo note={`Фото статьи ${n}`} className="aspect-[415/275] w-full" />
                    </div>
                  </Link>
                  <div className="mt-7">
                    <Link href="/blog" className="link-line text-base uppercase text-primary">
                      Категория
                    </Link>
                  </div>
                  <h3 className="mt-3 text-[28px] font-medium leading-tight text-ink md:text-[30px]">
                    <Link href="/blog-details" className="transition-colors duration-300 hover:text-primary">
                      Заголовок статьи {n}
                    </Link>
                  </h3>
                  <p className="mt-5 text-lg leading-relaxed">1–2 предложения: о чём статья.</p>
                  <Author />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
