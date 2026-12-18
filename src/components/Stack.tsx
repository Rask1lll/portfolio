import type { ReactNode } from "react";
import type { IconType } from "react-icons";
import {
  TbApi,
  TbBolt,
  TbBrandCss3,
  TbBrandFigma,
  TbBrandFramerMotion,
  TbBrandGit,
  TbBrandHtml5,
  TbBrandJavascript,
  TbBrandNextjs,
  TbBrandNodejs,
  TbBrandNpm,
  TbBrandReact,
  TbBrandTailwind,
  TbBrandThreejs,
  TbBrandTypescript,
  TbBrandVite,
  TbChartBar,
  TbChecklist,
  TbDragDrop,
  TbForms,
  TbHierarchy3,
  TbLanguage,
  TbPlugConnected,
  TbRoute,
  TbSparkles,
  TbStack2,
  TbTestPipe,
  TbWaveSine,
} from "react-icons/tb";
import { useLang } from "../i18n";
import StackCubes from "./StackCubes";
import { Reveal, SectionTitle } from "./ui";

// Названия технологий не переводятся. Где нет фирменной иконки, стоит нейтральная линейная по смыслу.
const FRONTEND: [IconType, string][] = [
  [TbBrandHtml5, "HTML"],
  [TbBrandCss3, "CSS"],
  [TbBrandJavascript, "JavaScript"],
  [TbBrandTypescript, "TypeScript"],
  [TbBrandReact, "React"],
  [TbBrandNextjs, "Next.js"],
  [TbBrandTailwind, "Tailwind"],
  [TbStack2, "Zustand"],
  [TbRoute, "React Router"],
  [TbBrandFramerMotion, "Framer Motion"],
  [TbWaveSine, "Anime.js"],
  [TbBrandThreejs, "Three.js"],
];

const LIBRARIES: [IconType, string][] = [
  [TbLanguage, "next-intl / i18next"],
  [TbDragDrop, "dnd-kit"],
  [TbHierarchy3, "React Flow"],
  [TbChartBar, "Recharts"],
  [TbForms, "React Hook Form"],
  [TbApi, "Axios"],
  [TbPlugConnected, "WebSocket"],
];

function Items({ list }: { list: [IconType, string][] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
      {list.map(([Icon, label]) => (
        <li key={label} className="flex items-center gap-2.5 font-medium text-coal">
          <Icon aria-hidden className="size-5 shrink-0" />
          {label}
        </li>
      ))}
    </ul>
  );
}

function Group({ title, delay = 0, className = "", children }: { title: string; delay?: number; className?: string; children: ReactNode }) {
  return (
    <Reveal delay={delay} className={`border-t-2 border-coal pt-6 ${className}`}>
      <h3 className="mb-5 font-mono text-sm font-semibold uppercase">{title}</h3>
      {children}
    </Reveal>
  );
}

// Лаймовая плашка во всю ширину, чёрный текст (контраст около 11:1).
// Три компактные группы по две колонки в ряд, под ними UI/UX строкой.
export default function Stack() {
  const { t } = useLang();
  const s = t.stack;
  const tools: [IconType, string][] = [
    [TbBrandGit, "Git"],
    [TbBrandNpm, "npm"],
    [TbBrandNodejs, "Node.js"],
    [TbBrandVite, "Vite"],
    [TbChecklist, "ESLint"],
    [TbTestPipe, "Jest + Testing Library"],
    [TbBrandFigma, "Figma"],
    [TbSparkles, s.claude],
    [TbBolt, s.python],
  ];
  return (
    <section id="stack" className="scroll-mt-14 bg-lime py-24 text-coal md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionTitle mark={<StackCubes className="h-14 md:h-20 lg:h-24" />}>{s.title}</SectionTitle>
        <div className="grid gap-12 lg:grid-cols-3 lg:gap-10">
          <Group title={s.frontend}>
            <Items list={FRONTEND} />
          </Group>
          <Group title={s.libraries} delay={0.08}>
            <Items list={LIBRARIES} />
          </Group>
          <Group title={s.tools} delay={0.16}>
            <Items list={tools} />
          </Group>
          <Group title={s.uiux} delay={0.24} className="lg:col-span-3">
            <p className="text-xl leading-relaxed font-semibold md:text-2xl">
              {s.uiuxItems.map((x, i) => (
                <span key={x}>
                  {i > 0 && (
                    <span aria-hidden className="text-ultra">
                      {" / "}
                    </span>
                  )}
                  {x}
                </span>
              ))}
            </p>
          </Group>
        </div>
      </div>
    </section>
  );
}
