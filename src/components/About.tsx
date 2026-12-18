import { useLang } from "../i18n";
import DeskScene from "./DeskScene";
import { Reveal, SectionTitle } from "./ui";

// Почти чёрный раздел: крупный абзац с лаймовыми ключевыми словами, затем опыт и образование
// строками «даты узкой колонкой слева, справа место, роль и пункты». У текущей работы оранжевый тег «сейчас».
// Подзаголовок «Опыт» и «Образование»: один уровень и размер, крупнее записей.
const SUB = "mb-6 font-poster text-2xl leading-none text-fog uppercase md:text-4xl";

function Row({ period, place, role, intro, points, current, now, compact }: {
  period: string; place: string; role: string; intro?: string; points?: string[]; current?: boolean; now?: string; compact?: boolean;
}) {
  return (
    <Reveal className={`grid gap-2 border-t border-fog/20 md:grid-cols-[11rem_1fr] md:gap-10 ${compact ? "py-6" : "py-8 md:py-10"}`}>
      <p className="pt-1 font-mono text-sm text-fog/70 tabular-nums">{period}</p>
      <div>
        <h4 className={`flex flex-wrap items-center gap-3 font-semibold text-fog ${compact ? "text-xl" : "text-2xl md:text-4xl"}`}>
          {place}
          {current && <span className="rounded-full bg-orange px-3 py-1 font-sans text-xs font-semibold tracking-wide text-coal uppercase">{now}</span>}
        </h4>
        <p className="mt-1 font-medium text-lime">{role}</p>
        {intro && <p className="mt-4 max-w-3xl text-lg text-fog/90">{intro}</p>}
        {points && (
          <ul className="mt-5 grid gap-x-10 gap-y-2.5 text-fog/80 md:grid-cols-2">
            {points.map((pt) => (
              <li key={pt} className="flex gap-3">
                <span aria-hidden className="mt-2.5 h-0.5 w-3 shrink-0 bg-lime" />
                {pt}
              </li>
            ))}
          </ul>
        )}
      </div>
    </Reveal>
  );
}

// Заголовок раздела начинается сразу у ровного края обложки hero.
export default function About() {
  const { t } = useLang();
  const a = t.about;
  return (
    <section id="about" className="scroll-mt-14 bg-coal pt-6 pb-24 text-fog md:pt-8 md:pb-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionTitle brick={false} aside={<DeskScene className="h-32 w-auto self-start sm:h-44 sm:self-auto lg:h-60" />}>
          {a.title}
        </SectionTitle>
        <Reveal>
          <p className="max-w-5xl text-2xl leading-snug font-semibold md:text-5xl md:leading-[1.12]">
            {a.lead.map(([text, hot], i) =>
              hot ? (
                <em key={i} className="text-lime not-italic">
                  {text}
                </em>
              ) : (
                <span key={i}>{text}</span>
              )
            )}
          </p>
        </Reveal>

        <h3 className={SUB + " mt-20 md:mt-28"}>{a.work}</h3>
        {a.jobs.map((j, i) => (
          <Row key={j.place} period={j.period} place={j.place} role={j.role} intro={j.intro} points={j.points} current={i === 0} now={a.now} />
        ))}

        {/* Отдельный подраздел: отступ сверху заметно больше, чем между записями */}
        <h3 className={SUB + " mt-24 md:mt-36"}>{a.education}</h3>
        {a.schools.map((s) => (
          <Row key={s.place} period={s.period} place={s.place} role={s.role} compact />
        ))}
      </div>
    </section>
  );
}
