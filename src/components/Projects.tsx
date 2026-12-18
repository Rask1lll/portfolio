import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { TbArrowDown, TbArrowUpRight } from "react-icons/tb";
import { GITHUB, PROJECTS, type Project } from "../data";
import { useLang } from "../i18n";

const src = (shot: string) => import.meta.env.BASE_URL + encodeURI(shot);
const K = PROJECTS.length + 1; // слайды ленты: проекты и финальная плитка «Больше на GitHub»

// Окно браузера в стиле hero: панель с точками и адресной строкой, внутри скриншот.
// Без скриншота — однотонный ультрамариновый экран с названием проекта.
// active: скриншот медленно листается вниз, как будто смотришь сайт.
function BrowserWindow({ p, name, active = false }: { p: Project; name: string; active?: boolean }) {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-xl bg-white shadow-[0_24px_60px_-20px_rgb(46_28_149/0.45)]">
      <div className="flex h-9 shrink-0 items-center gap-3 bg-[#e6e5e1] px-3.5">
        <span className="flex gap-1.5">
          {["#aeabc0", "#c6c3d6", "#d9d7d0"].map((c) => (
            <span key={c} className="size-2.5 rounded-full" style={{ background: c }} />
          ))}
        </span>
        <span className="h-5 flex-1 rounded-full bg-white" />
      </div>
      <div className="relative flex-1 overflow-hidden">
        {p.shot ? (
          <img
            src={src(p.shot)}
            alt={name}
            loading="lazy"
            className="absolute inset-0 size-full object-cover"
            style={{ objectPosition: active ? "50% 100%" : "50% 0%", transition: `object-position ${active ? 16 : 0.8}s linear` }}
          />
        ) : (
          <div className="grid size-full place-items-center bg-ultra p-6">
            <span className="text-center font-poster text-2xl leading-none text-white uppercase md:text-4xl">{name}</span>
          </div>
        )}
      </div>
    </div>
  );
}

function Caption({ p }: { p: Project }) {
  const { t } = useLang();
  const text = t.projects.items[p.key];
  return (
    <>
      <h3 className="font-poster text-3xl leading-[0.98] break-words text-coal uppercase md:text-[clamp(1.6rem,2.6vw,2.6rem)]">{text.name}</h3>
      <p className="mt-4 max-w-md text-lg text-coal/75">{text.line}</p>
      <p className="mt-4 font-mono text-xs tracking-wide text-coal/70 uppercase md:text-sm">{p.stack.join(" · ")}</p>
    </>
  );
}

function GithubLink({ href, label, tabIndex }: { href: string; label: string; tabIndex?: number }) {
  const { t } = useLang();
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      tabIndex={tabIndex}
      className="inline-flex items-center gap-1 rounded-full border-2 border-coal px-3 py-1 text-sm font-semibold text-coal transition-colors hover:border-orange hover:bg-orange"
    >
      {t.projects.github}
      <TbArrowUpRight aria-hidden className="size-4" />
    </a>
  );
}

// --- Мобильный и prefers-reduced-motion: обычный вертикальный список.
function ProjectList() {
  const { t } = useLang();
  return (
    <div className="mx-auto max-w-3xl space-y-16 px-5 pb-24 md:px-8">
      {PROJECTS.map((p) => {
        const text = t.projects.items[p.key];
        return (
          <article key={p.key}>
            <div className="aspect-[16/10]">
              <BrowserWindow p={p} name={text.name} />
            </div>
            <div className="mt-6">
              <Caption p={p} />
              {p.github && (
                <div className="mt-5">
                  <GithubLink href={p.github} label={`${text.name}: ${t.projects.githubLabel}`} />
                </div>
              )}
            </div>
          </article>
        );
      })}
      <a href={GITHUB} target="_blank" rel="noreferrer" className="flex items-center justify-between bg-lime p-8 font-poster text-2xl text-coal uppercase">
        {t.projects.more}
        <TbArrowUpRight aria-hidden className="size-8" />
      </a>
    </div>
  );
}

// --- Десктоп: слайд ленты. d — расстояние до центра в слайдах (0 — активный).
// Соседи меньше, повёрнуты в 3D и приглушены; у центра окно «выпрямляется» во фронтальный вид.
function Slide({ i, pos, children }: { i: number; pos: MotionValue<number>; children: ReactNode }) {
  const d = useTransform(pos, (v) => i - v);
  const base = PROJECTS[i]?.work ? 1 : 0.9; // окна AIDAN чуть крупнее
  const scale = useTransform(d, (v) => base * (1 - Math.min(Math.abs(v), 1.4) * 0.22));
  const rotateY = useTransform(d, (v) => Math.max(-1, Math.min(1, v)) * -28);
  const rotateX = useTransform(d, (v) => Math.min(Math.abs(v), 1) * 14);
  // Пролистанные окна (слева) быстро гаснут, чтобы не залезать под подпись; следующие справа только приглушены.
  const opacity = useTransform(d, (v) => (v < 0 ? Math.max(0, 1 + v * 1.8) : 1 - Math.min(v, 1.5) * 0.45));
  return (
    <motion.div
      className="absolute top-0 h-full"
      style={{ left: `calc(${i} * var(--step))`, width: "var(--win)", scale, rotateY, rotateX, opacity, transformPerspective: 1600 }}
    >
      {children}
    </motion.div>
  );
}

function Strip() {
  const { t } = useLang();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const pos = useTransform(p, (v) => v * (K - 1)); // позиция ленты в слайдах
  const [active, setActive] = useState(0);
  useMotionValueEvent(pos, "change", (v) => setActive(Math.min(K - 1, Math.max(0, Math.round(v)))));
  const x = useTransform(pos, (v) => `calc(${-v} * var(--step))`);
  const ghostX = useTransform(p, [0, 1], ["4vw", "-30vw"]); // фоновое название едет медленнее ленты
  const project = PROJECTS[active];

  // Фокус с клавиатуры на ссылке слайда докручивает страницу так, чтобы этот слайд стал активным.
  const focusSlide = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + scrollY;
    scrollTo({ top: top + (i / (K - 1)) * (el.offsetHeight - innerHeight) });
  };

  return (
    <section
      id="projects"
      ref={ref}
      className="relative bg-fog text-coal"
      // Весь проход ленты — около 1,8 экрана прокрутки сверх закреплённого экрана.
      style={{ height: "280vh", ["--win" as string]: "min(58vw, 92vh)", ["--step" as string]: "calc(var(--win) + 6vw)" }}
    >
      <div className="sticky top-0 flex h-[100dvh] flex-col overflow-hidden pt-20 pb-10">
        {/* верхняя строка: заголовок, счётчик, лаймовая полоса прогресса */}
        <div className="mx-auto flex w-full max-w-7xl items-end justify-between gap-6 px-8">
          <h2 className="font-poster text-5xl leading-none uppercase lg:text-7xl">{t.projects.title}</h2>
          <p className="font-mono text-sm tabular-nums" aria-hidden>
            {String(Math.min(active + 1, PROJECTS.length)).padStart(2, "0")} / {String(PROJECTS.length).padStart(2, "0")}
          </p>
        </div>
        <div className="mx-auto mt-5 h-1 w-full max-w-7xl px-8">
          <div className="h-full bg-coal/10">
            <motion.div className="h-full origin-left bg-lime" style={{ scaleX: p }} />
          </div>
        </div>

        <div className="relative mt-8 flex-1">
          {/* позади ленты: контурное название активного проекта, почти прозрачное */}
          <motion.div aria-hidden className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 whitespace-nowrap" style={{ x: ghostX }}>
            <AnimatePresence mode="wait">
              <motion.span
                key={project?.key ?? "more"}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="font-poster text-[18vw] leading-none text-transparent uppercase [-webkit-text-stroke:1.5px_rgb(17_17_19/0.09)]"
              >
                {project ? t.projects.items[project.key].name : "GitHub"}
              </motion.span>
            </AnimatePresence>
          </motion.div>

          {/* подпись активного проекта слева, выезжает из-под маски */}
          <div className="absolute top-1/2 left-[max(2rem,calc((100vw-80rem)/2+2rem))] z-10 w-[min(24rem,calc(64vw-var(--win)/2-max(2rem,calc((100vw-80rem)/2+2rem))-2.5rem))] -translate-y-1/2">
            <AnimatePresence mode="wait">
              {project && (
                <motion.div key={project.key} className="overflow-hidden">
                  <motion.div initial={{ y: "105%" }} animate={{ y: 0 }} exit={{ y: "-105%" }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}>
                    <Caption p={project} />
                    {project.github && (
                      <div className="mt-5">
                        {/* дубль ссылки слайда: из порядка Tab убран, с клавиатуры работает ссылка на самом слайде */}
                        <GithubLink href={project.github} label={t.projects.githubLabel} tabIndex={-1} />
                      </div>
                    )}
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* лента: активное окно стоит по центру правой части экрана */}
          <motion.div className="absolute inset-y-[4%] left-[calc(64vw-var(--win)/2)]" style={{ x }}>
            {Array.from({ length: K }, (_, i) => (
              <Slide key={i} i={i} pos={pos}>
                {i < PROJECTS.length ? (
                  <div className="flex h-full flex-col justify-center">
                    <div className="aspect-[16/10] w-full">
                      <BrowserWindow p={PROJECTS[i]} name={t.projects.items[PROJECTS[i].key].name} active={i === active} />
                    </div>
                    {PROJECTS[i].github && (
                      <a
                        href={PROJECTS[i].github}
                        target="_blank"
                        rel="noreferrer"
                        onFocus={() => focusSlide(i)}
                        className="sr-only focus:not-sr-only focus:mt-3 focus:self-start focus:rounded-full focus:bg-coal focus:px-3 focus:py-1 focus:text-sm focus:text-fog"
                      >
                        {t.projects.items[PROJECTS[i].key].name}: {t.projects.githubLabel}
                      </a>
                    )}
                  </div>
                ) : (
                  <div className="flex h-full items-center">
                    <a
                      href={GITHUB}
                      target="_blank"
                      rel="noreferrer"
                      onFocus={() => focusSlide(i)}
                      className="flex aspect-[16/10] w-full flex-col justify-between bg-lime p-10 text-coal transition-colors hover:bg-[#c3e65a]"
                    >
                      <TbArrowUpRight aria-hidden className="size-16 self-end" />
                      <span className="font-poster text-5xl leading-none uppercase lg:text-7xl">{t.projects.more}</span>
                    </a>
                  </div>
                )}
              </Slide>
            ))}
          </motion.div>
        </div>

        {/* всегда видимый выход из ленты: прокрутка к стеку мимо оставшихся проектов */}
        <div className="mx-auto w-full max-w-7xl px-8">
          <a
            href="#stack"
            className="group focus-dark inline-flex items-center gap-3 bg-lime px-6 py-4 font-poster text-xl text-coal uppercase transition-colors hover:bg-[#c3e65a] lg:text-2xl"
          >
            {t.projects.toStack}
            <TbArrowDown aria-hidden className="size-6 transition-transform duration-200 motion-safe:group-hover:translate-y-1" />
          </a>
        </div>
      </div>
    </section>
  );
}

// Лента включается только на ширине от 1024 px и без prefers-reduced-motion: уже колонка подписи слишком узкая.
// Иначе вертикальный список.
function useWide() {
  const [wide, setWide] = useState(() => matchMedia("(min-width: 1024px)").matches);
  useEffect(() => {
    const m = matchMedia("(min-width: 1024px)");
    const on = () => setWide(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return wide;
}

export default function Projects() {
  const { t } = useLang();
  const still = useReducedMotion();
  const wide = useWide();
  if (wide && !still) return <Strip />;
  return (
    <section id="projects" className="scroll-mt-14 bg-fog pt-24 text-coal">
      <h2 className="mx-auto mb-12 max-w-3xl px-5 font-poster text-[2.6rem] leading-[0.92] uppercase md:px-8 md:text-7xl">{t.projects.title}</h2>
      <ProjectList />
    </section>
  );
}
