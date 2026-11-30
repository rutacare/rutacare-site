import Reveal from "../Reveal";

/*
  Цифры под первым блоком страницы «О нас» (по видео):
  - тот же светло-зелёный фон, что у первого блока;
  - три колонки, между ними тонкие вертикальные линии;
  - крупная зелёная цифра, заголовок, абзац;
  - колонки всплывают снизу и проявляются по очереди слева направо.
  Цифры и тексты — заглушки.
*/

const items = [1, 2, 3].map((n) => ({
  number: "00",
  title: `Показатель ${n}`,
  text: "1–2 предложения: что означает эта цифра для семей подопечных.",
}));

export default function AboutStats() {
  return (
    <section className="bg-mint pb-20">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-6 md:grid-cols-3 md:gap-0 lg:px-10">
        {items.map((it, i) => (
          <Reveal
            key={it.title}
            y={50}
            duration={0.8}
            delay={i * 0.15}
            className={i > 0 ? "md:border-l md:border-primary/30 md:pl-8" : "md:pr-8"}
          >
            <div className="text-[52px] font-medium leading-none text-primary-dark md:text-[60px]">{it.number}</div>
            <h3 className="mt-4 text-[26px] font-medium text-ink">{it.title}</h3>
            <p className="mt-3 max-w-[320px] text-lg leading-relaxed text-text/90">{it.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
