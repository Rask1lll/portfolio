import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

// Все тексты сайта. Ключи en и kk проверяются по ru через тип Dict.
// Кейсы AIDAN описаны общими словами, без кода и внутренних деталей: перед публикацией их стоит вычитать.
const ru = {
  nav: {
    about: "Обо мне",
    projects: "Проекты",
    stack: "Стек",
    contacts: "Контакты",
    langLabel: "Язык сайта",
    openMenu: "Открыть меню",
    closeMenu: "Закрыть меню",
  },
  hero: {
    byline: "Рассул Сатпеков, Астана",
    title: "Front-End разработчик и UI/UX дизайнер",
    lead: "React, TypeScript и Next.js в коде, Figma в дизайне: веду интерфейс от вайрфрейма до продакшна.",
    ctaProjects: "Смотреть проекты",
    ctaContact: "Связаться",
    sceneLabel: "Иллюстрация: окно браузера, в котором из объёмных блоков собирается сайт: шапка, hero с картинкой, кнопка, три карточки и подвал",
  },
  projects: {
    title: "Проекты",
    lead: "Рабочие проекты в AIDAN и личные проекты на GitHub.",
    github: "GitHub",
    githubLabel: "Код проекта на GitHub",
    more: "Больше на GitHub",
    toStack: "Перейти к стеку",
    work: "работа",
    items: {
      landings: {
        name: "AIDAN",
        line: "Лендинги продуктов платформы: от макета в Figma до адаптивной вёрстки с анимациями.",
      },
      viewer: {
        name: "Masterplan",
        line: "Интерфейс платформы с 3D и картой.",
      },
      kokzhiek: {
        name: "Kokzhiek",
        line: "Образовательная платформа: редактор глав с drag-and-drop, офлайн-режим, квизы, ролевой интерфейс.",
      },
      school: {
        name: "School Management System",
        line: "Порталы для учеников, учителей и администрации: задания, оценки, посещаемость, расписание.",
      },
      minilingo: {
        name: "MiniLingo",
        line: "Английский через мини-игры: уроки, XP-прогрессия и лидерборд.",
      },
    },
  },
  about: {
    title: "Обо мне",
    now: "сейчас",
    // Абзац о себе: части с true выделяются акцентом.
    lead: [
      ["Проектирую интерфейсы ", false],
      ["в Figma", true],
      [" и сам довожу их ", false],
      ["до продакшна", true],
      [" на React, TypeScript и Next.js.", false],
    ] as [string, boolean][],
    work: "Опыт",
    education: "Образование",
    jobs: [
      {
        place: "AIDAN",
        role: "Front-End Developer / UI/UX Designer",
        period: "ноябрь 2025 - сейчас",
        intro: "Платформа для проверки строительных проектов. Веду интерфейсы от исследования и макетов в Figma до продакшн-кода.",
        points: [
          "Проектирую интерфейсы в Figma: user flows, вайрфреймы, прототипы и адаптивные макеты.",
          "Собрал и поддерживаю дизайн-систему продукта: типографика, отступы, цвета, состояния и варианты компонентов.",
          "Сверстал продуктовые лендинги платформы с анимациями на Framer Motion и Anime.js.",
          "Разрабатываю 3D-вьюер BIM-моделей на Three.js: навигация по модели, выбор элементов, привязка к карте и солнцу (ГИС).",
          "Пишу фронтенд на React, Next.js, TypeScript и Zustand, интегрирую его с REST API.",
          "Оптимизирую производительность: загрузку моделей и отзывчивость интерфейса на тяжёлых сценах.",
          "Работаю в кросс-функциональной команде с бэкендом, ML-инженерами и продуктом.",
        ],
      },
      {
        place: "Kai Deep Tech",
        role: "Fullstack Developer",
        period: "июль - октябрь 2025",
        intro: "Продуктовая команда, где я отвечал в основном за фронтенд и немного за бэкенд.",
        points: [
          "Разработал и запустил новые адаптивные страницы сайта.",
          "Интегрировал фронтенд с бэкенд-API.",
          "Сделал мультиязычность интерфейса на i18next.",
          "Довёл кроссплатформенный UI до стабильной работы и доступности.",
          "Брал задачи на бэкенде на Python и FastAPI.",
        ],
      },
    ],
    schools: [
      { place: "Astana IT University", role: "Бакалавриат, Software Engineering", period: "2023 - 2026" },
      { place: "Alem School", role: "Курс: Go → Front-End", period: "2024 - 2025" },
    ],
  },
  stack: {
    title: "Стек",
    frontend: "Frontend",
    libraries: "Библиотеки",
    tools: "Инструменты",
    uiux: "UI/UX",
    claude: "Claude (ИИ-ассистент)",
    python: "Python и FastAPI (база)",
    uiuxItems: ["Wireframing", "Prototyping", "User Flows", "Design Systems", "Auto Layout", "Components & Variants"],
  },
  contacts: {
    title: "Контакты",
    lead: "Открыт к предложениям по Front-End и UI/UX. Проще всего написать на почту.",
    copy: "Скопировать",
    copied: "Скопировано",
    copyLabel: "Скопировать email",
  },
  footer: {
    name: "Рассул Сатпеков",
    top: "Наверх",
  },
};

type Dict = typeof ru;

const en: Dict = {
  nav: {
    about: "About",
    projects: "Projects",
    stack: "Stack",
    contacts: "Contact",
    langLabel: "Site language",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  hero: {
    byline: "Rassul Satpekov, Astana",
    title: "Front-End Developer and UI/UX Designer",
    lead: "React, TypeScript and Next.js in code, Figma in design: I take an interface from wireframe to production.",
    ctaProjects: "View projects",
    ctaContact: "Get in touch",
    sceneLabel: "Illustration: a browser window where a site is built from solid blocks: a header, a hero with an image, a button, three cards and a footer",
  },
  projects: {
    title: "Projects",
    lead: "Work projects at AIDAN and personal projects on GitHub.",
    github: "GitHub",
    githubLabel: "Project code on GitHub",
    more: "More on GitHub",
    toStack: "Skip to stack",
    work: "work",
    items: {
      landings: {
        name: "AIDAN",
        line: "Landing pages for the platform's products, from a Figma layout to responsive, animated code.",
      },
      viewer: {
        name: "Masterplan",
        line: "The platform interface with 3D and a map.",
      },
      kokzhiek: {
        name: "Kokzhiek",
        line: "An education platform: drag-and-drop chapter editor, offline mode, quizzes, role-based UI.",
      },
      school: {
        name: "School Management System",
        line: "Portals for students, teachers and staff: assignments, grades, attendance, schedule.",
      },
      minilingo: {
        name: "MiniLingo",
        line: "Learning English through mini-games: lessons, XP progression and a leaderboard.",
      },
    },
  },
  about: {
    title: "About",
    now: "now",
    lead: [
      ["I design interfaces ", false],
      ["in Figma", true],
      [" and take them ", false],
      ["to production", true],
      [" myself with React, TypeScript and Next.js.", false],
    ] as [string, boolean][],
    work: "Experience",
    education: "Education",
    jobs: [
      {
        place: "AIDAN",
        role: "Front-End Developer / UI/UX Designer",
        period: "November 2025 - present",
        intro: "A platform for reviewing construction projects. I lead interfaces from research and Figma layouts to production code.",
        points: [
          "Design interfaces in Figma: user flows, wireframes, prototypes and responsive layouts.",
          "Built and maintain the product design system: typography, spacing, colour, states and component variants.",
          "Built the platform's product landing pages with animations in Framer Motion and Anime.js.",
          "Develop a 3D BIM model viewer in Three.js: model navigation, element selection, placement on a map and sun (GIS).",
          "Write the front end in React, Next.js, TypeScript and Zustand and integrate it with REST APIs.",
          "Optimise performance: model loading and interface responsiveness on heavy scenes.",
          "Work in a cross-functional team with back-end, ML engineers and product.",
        ],
      },
      {
        place: "Kai Deep Tech",
        role: "Fullstack Developer",
        period: "July - October 2025",
        intro: "A product team where I was mostly responsible for the front end and partly for the back end.",
        points: [
          "Built and shipped new responsive pages for the website.",
          "Integrated the front end with back-end APIs.",
          "Added interface localisation with i18next.",
          "Brought the cross-platform UI to stable, accessible operation.",
          "Took on back-end tasks in Python and FastAPI.",
        ],
      },
    ],
    schools: [
      { place: "Astana IT University", role: "Bachelor's, Software Engineering", period: "2023 - 2026" },
      { place: "Alem School", role: "Course: Go → Front-End", period: "2024 - 2025" },
    ],
  },
  stack: {
    title: "Stack",
    frontend: "Frontend",
    libraries: "Libraries",
    tools: "Tools",
    uiux: "UI/UX",
    claude: "Claude (AI assistant)",
    python: "Python and FastAPI (basics)",
    uiuxItems: ["Wireframing", "Prototyping", "User Flows", "Design Systems", "Auto Layout", "Components & Variants"],
  },
  contacts: {
    title: "Contact",
    lead: "Open to Front-End and UI/UX roles. Email is the easiest way to reach me.",
    copy: "Copy",
    copied: "Copied",
    copyLabel: "Copy email",
  },
  footer: {
    name: "Rassul Satpekov",
    top: "Back to top",
  },
};

const kk: Dict = {
  nav: {
    about: "Мен туралы",
    projects: "Жобалар",
    stack: "Стек",
    contacts: "Байланыс",
    langLabel: "Сайт тілі",
    openMenu: "Мәзірді ашу",
    closeMenu: "Мәзірді жабу",
  },
  hero: {
    byline: "Рассул Сатпеков, Астана",
    title: "Front-End әзірлеуші және UI/UX дизайнер",
    lead: "Кодта React, TypeScript және Next.js, дизайнда Figma: интерфейсті вайрфреймнен продакшнға дейін жеткіземін.",
    ctaProjects: "Жобаларды көру",
    ctaContact: "Байланысу",
    sceneLabel: "Иллюстрация: браузер терезесі, онда көлемді блоктардан сайт құрастырылады: тақырып, суреті бар hero, батырма, үш карточка және футер",
  },
  projects: {
    title: "Жобалар",
    lead: "AIDAN-дағы жұмыс жобалары және GitHub-тағы жеке жобалар.",
    github: "GitHub",
    githubLabel: "Жобаның коды GitHub-та",
    more: "GitHub-та көбірек",
    toStack: "Стекке өту",
    work: "жұмыс",
    items: {
      landings: {
        name: "AIDAN",
        line: "Платформа өнімдерінің лендингтері: Figma макетінен анимациясы бар бейімделгіш вёрсткаға дейін.",
      },
      viewer: {
        name: "Masterplan",
        line: "3D және картасы бар платформа интерфейсі.",
      },
      kokzhiek: {
        name: "Kokzhiek",
        line: "Білім беру платформасы: drag-and-drop тарау редакторы, офлайн режим, квиздер, рөлдік интерфейс.",
      },
      school: {
        name: "School Management System",
        line: "Оқушыларға, мұғалімдерге және әкімшілікке арналған порталдар: тапсырмалар, бағалар, қатысу, кесте.",
      },
      minilingo: {
        name: "MiniLingo",
        line: "Ағылшын тілін мини-ойындар арқылы үйрену: сабақтар, XP прогресі және көшбасшылар тақтасы.",
      },
    },
  },
  about: {
    title: "Мен туралы",
    now: "қазір",
    lead: [
      ["Интерфейстерді ", false],
      ["Figma-да", true],
      [" жобалаймын және оларды React, TypeScript пен Next.js арқылы ", false],
      ["продакшнға дейін", true],
      [" өзім жеткіземін.", false],
    ] as [string, boolean][],
    work: "Тәжірибе",
    education: "Білім",
    jobs: [
      {
        place: "AIDAN",
        role: "Front-End Developer / UI/UX Designer",
        period: "2025 ж. қараша - қазір",
        intro: "Құрылыс жобаларын тексеруге арналған платформа. Интерфейстерді зерттеу мен Figma макеттерінен продакшн-кодқа дейін жүргіземін.",
        points: [
          "Figma-да интерфейстерді жобалаймын: user flows, вайрфреймдер, прототиптер және бейімделгіш макеттер.",
          "Өнімнің дизайн-жүйесін құрып, қолдап отырмын: типографика, шегіністер, түстер, компоненттердің күйлері мен нұсқалары.",
          "Платформаның өнім лендингтерін Framer Motion және Anime.js анимацияларымен жасадым.",
          "Three.js-те BIM-модельдердің 3D-вьюерін әзірлеймін: модель бойынша навигация, элементтерді таңдау, картаға және күнге байланыстыру (ГАЖ).",
          "React, Next.js, TypeScript және Zustand-та фронтенд жазамын, оны REST API-мен біріктіремін.",
          "Өнімділікті оңтайландырамын: модельдерді жүктеу және ауыр сахналарда интерфейстің жауап беруі.",
          "Бэкенд, ML-инженерлер және өнім командасымен бірге кросс-функционалды командада жұмыс істеймін.",
        ],
      },
      {
        place: "Kai Deep Tech",
        role: "Fullstack Developer",
        period: "2025 ж. шілде - қазан",
        intro: "Өнім командасы, онда мен негізінен фронтендке және аздап бэкендке жауап бердім.",
        points: [
          "Сайттың жаңа бейімделгіш беттерін әзірлеп, іске қостым.",
          "Фронтендті бэкенд-API-мен біріктірдім.",
          "i18next арқылы интерфейсті көптілді еттім.",
          "Кроссплатформалы UI-ды тұрақты жұмысқа және қолжетімділікке жеткіздім.",
          "Python және FastAPI-да бэкенд тапсырмаларын алдым.",
        ],
      },
    ],
    schools: [
      { place: "Astana IT University", role: "Бакалавриат, Software Engineering", period: "2023 - 2026" },
      { place: "Alem School", role: "Курс: Go → Front-End", period: "2024 - 2025" },
    ],
  },
  stack: {
    title: "Стек",
    frontend: "Frontend",
    libraries: "Кітапханалар",
    tools: "Құралдар",
    uiux: "UI/UX",
    claude: "Claude (ЖИ-көмекші)",
    python: "Python және FastAPI (негіздері)",
    uiuxItems: ["Wireframing", "Prototyping", "User Flows", "Design Systems", "Auto Layout", "Components & Variants"],
  },
  contacts: {
    title: "Байланыс",
    lead: "Front-End және UI/UX бойынша ұсыныстарға ашықпын. Поштаға жазу ең оңай.",
    copy: "Көшіру",
    copied: "Көшірілді",
    copyLabel: "Email-ді көшіру",
  },
  footer: {
    name: "Рассул Сатпеков",
    top: "Жоғары",
  },
};

// kk — казахский; в переключателе подписан «KZ».
export type Lang = "ru" | "kk" | "en";
export const LANGS: [Lang, string][] = [
  ["ru", "RU"],
  ["kk", "KZ"],
  ["en", "EN"],
];
export type ProjectKey = keyof Dict["projects"]["items"];
const dicts = { ru, kk, en };

const LangContext = createContext<{ lang: Lang; t: Dict; setLang: (l: Lang) => void }>({
  lang: "ru",
  t: ru,
  setLang: () => {},
});

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() =>
    (["en", "kk"] as const).find((l) => l === localStorage.getItem("lang")) ?? "ru"
  );
  useEffect(() => {
    localStorage.setItem("lang", lang);
    document.documentElement.lang = lang;
  }, [lang]);
  return (
    <LangContext.Provider value={{ lang, t: dicts[lang], setLang }}>{children}</LangContext.Provider>
  );
}

export const useLang = () => useContext(LangContext);
