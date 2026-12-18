import type { ProjectKey } from "./i18n";

// Не тексты, а данные: стек, картинки, ссылки. Тексты проектов лежат в словаре.
// Скриншоты — страницы целиком шириной 1440 из public/projects (листаются в окне ленты).
// У работ AIDAN ссылок нет. School и MiniLingo без живого деплоя: их скриншоты взяты из старой версии сайта.
// Kokzhiek: все страницы за входом, поэтому страница «Книги» снята локально из репозитория на мок-данных.
export type Project = { key: ProjectKey; stack: string[]; shot?: string; github?: string; work?: boolean };

export const PROJECTS: Project[] = [
  { key: "landings", work: true, stack: ["Figma", "Next.js", "TypeScript", "Framer Motion"], shot: "projects/aidan.webp" },
  { key: "viewer", work: true, stack: ["React", "Three.js", "TypeScript", "Zustand"], shot: "projects/masterplan.webp" },
  { key: "kokzhiek", stack: ["Next.js", "Zustand", "next-intl", "Service Worker"], shot: "projects/kokzhiek.webp", github: "https://github.com/Rask1lll/kokzhiek-next" },
  { key: "school", stack: ["Next.js", "Tailwind", "Zustand"], shot: "projects/school.webp", github: "https://github.com/Rask1lll/school-management" },
  { key: "minilingo", stack: ["React", "React Router", "CSS Modules"], shot: "projects/minilingo.webp", github: "https://github.com/Rask1lll/miniLingo" },
];

export const EMAIL = "satpekovrasul@gmail.com";
export const GITHUB = "https://github.com/Rask1lll";
// Ник из старой версии сайта (там была ссылка tg://resolve?domain=<@Rask1lll>), пользователь ещё не подтвердил.
export const TELEGRAM = "https://t.me/Rask1lll";
// Ссылка из старой версии сайта, пользователь ещё не подтвердил её.
export const LINKEDIN = "https://www.linkedin.com/in/%D1%80%D0%B0%D1%81%D1%83%D0%BB-%D1%81%D0%B0%D1%82%D0%BF%D0%B5%D0%BA%D0%BE%D0%B2-b45a73304/";

