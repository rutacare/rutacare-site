import Reveal from "../Reveal";
import FaqItem from "../FaqItem";

/*
  «Самые частые вопросы» на странице FAQ (по видео), белый фон:
  - заголовок по центру (вторая часть зелёная);
  - 6 вопросов в две колонки, светлые карточки; по клику ответ раскрывается;
  - левая колонка всплывает первой, правая — чуть позже и с большей глубины.
  Вопросы и ответы — заглушки.
*/

// Нумерация продолжает блок «С чего начать?» (там вопросы 1–4)
const items = [5, 6, 7, 8, 9, 10].map((n) => ({
  q: `Вопрос ${n}: что чаще всего спрашивают семьи?`,
  a: `Ответ ${n}: 2–3 предложения с понятным ответом на вопрос.`,
}));

export default function CommonQuestions() {
  const left = items.filter((_, i) => i % 2 === 0);
  const right = items.filter((_, i) => i % 2 === 1);
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        <Reveal className="text-center">
          <h2 className="text-[38px] font-medium leading-[1.2] text-ink md:text-[48px]">
            Ответы на <span className="text-primary">практические вопросы.</span>
          </h2>
        </Reveal>
        <div className="mt-14 grid items-start gap-5 md:grid-cols-2">
          <div className="space-y-5">
            {left.map((f, i) => (
              <FaqItem key={f.q} q={f.q} a={f.a} delay={i * 0.1} cardClass="bg-surface" swapColors />
            ))}
          </div>
          <div className="space-y-5">
            {right.map((f, i) => (
              <FaqItem key={f.q} q={f.q} a={f.a} delay={0.3 + i * 0.1} y={70} cardClass="bg-surface" swapColors />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
