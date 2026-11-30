import Link from "next/link";
import Photo from "../Photo";
import { Eyebrow } from "../ui";
import Reveal from "../Reveal";

/*
  Блок «События» (по видео оригинала): мятный фон, 4 карточки.
  - фото со скруглёнными углами (~24px), плашка даты в левом верхнем углу
    с сильно скруглённым правым нижним углом;
  - при наведении на фото оно плавно приближается внутри рамки (~10%);
  - заголовок карточки — ссылка, при наведении становится бирюзовым;
  - ссылка «Подробнее» со стрелкой при наведении подчёркивается.
*/

const events = Array.from({ length: 4 }, (_, i) => ({
  date: "Дата",
  title: `Название события ${i + 1}`,
  text: "1–2 предложения о событии: что будет и для кого.",
  place: "Место проведения",
  photo: "Фото события",
}));

export default function Events() {
  return (
    <section className="bg-mint py-16 md:py-20">
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        <Reveal>
          <Eyebrow className="text-ink">Ближайшие события</Eyebrow>
          <h2 className="max-w-[620px] text-[38px] font-medium leading-[1.2] text-ink md:text-[52px]">
            Заголовок блока событий <span className="text-primary">с акцентом</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-x-12 gap-y-14 lg:grid-cols-2">
          {events.map((e, idx) => (
            <Reveal key={e.title} delay={(idx % 2) * 0.1}>
              <div className="grid grid-cols-[150px_1fr] gap-6 sm:grid-cols-[210px_1fr] sm:gap-7">
                <Link href="/event-details" className="group relative block self-start overflow-hidden rounded-[24px]">
                  {/* фото приближается при наведении */}
                  <div className="transition-transform duration-500 ease-out group-hover:scale-110">
                    <Photo note={e.photo} className="aspect-[210/272] w-full" />
                  </div>
                  <span className="absolute left-0 top-0 z-10 rounded-br-[40px] bg-accent py-3 pl-4 pr-6 text-lg text-ink">
                    {e.date}
                  </span>
                </Link>
                <div className="flex flex-col">
                  <h3 className="text-[26px] font-medium leading-tight text-ink md:text-[30px]">
                    <Link href="/event-details" className="transition-colors duration-300 hover:text-primary">
                      {e.title}
                    </Link>
                  </h3>
                  <p className="mt-5 text-lg leading-relaxed">{e.text}</p>
                  <div className="mt-5 flex items-center gap-3 text-lg text-ink">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-primary">
                      <path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2zm0 2.2l6 2v11.6l-6-2V6.2z" />
                    </svg>
                    {e.place}
                  </div>
                  <Link
                    href="/event-details"
                    className="link-line mt-auto flex items-center gap-2 self-end pt-6 text-lg text-primary"
                  >
                    Подробнее
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6">
                      <path d="M4 12h15M13 6l6 6-6 6" />
                    </svg>
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
