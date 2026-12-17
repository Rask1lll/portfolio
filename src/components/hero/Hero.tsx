import { LuArrowDown } from "react-icons/lu";
import { useLang } from "../../i18n";
import WindowScene from "./WindowScene";

// Обложка: сплошной ультрамарин без градиентов. Слева белый текст и лаймовая кнопка
// (чёрный на лайме около 11:1, белый на ультрамарине около 7:1), справа окно браузера.
// Сцена не выходит из своего прямоугольника, а он не пересекается с текстом.
export default function Hero() {
  const { t } = useLang();
  return (
    <section id="top" className="relative overflow-hidden bg-ultra text-white">
      <div className="mx-auto grid min-h-[100dvh] max-w-7xl content-center items-center gap-10 px-5 pt-24 pb-12 md:px-8 lg:grid-cols-12 lg:gap-8 lg:pt-20">
        <div className="lg:col-span-5">
          <h1 className="font-poster text-[clamp(1.9rem,9vw,2.3rem)] leading-[1.08] md:text-5xl lg:text-[clamp(2.2rem,3.4vw,3rem)]">
            {t.hero.title}
          </h1>
          <p className="mt-6 text-lg font-semibold">{t.hero.byline}</p>
          <p className="mt-3 max-w-md text-lg leading-relaxed text-white/90">{t.hero.lead}</p>
          <a
            href="#projects"
            className="group mt-8 inline-flex h-12 items-center gap-2.5 rounded-xl bg-lime px-6 font-semibold text-coal shadow-[0_5px_0_#1b1060] transition hover:-translate-y-0.5 hover:shadow-[0_7px_0_#1b1060] active:translate-y-1 active:shadow-[0_1px_0_#1b1060]"
          >
            {t.hero.ctaProjects}
            <LuArrowDown aria-hidden className="block size-[18px] transition-transform duration-200 motion-safe:group-hover:translate-y-[3px]" />
          </a>
        </div>
        <div data-scene className="-mx-5 md:mx-0 lg:col-span-7">
          <WindowScene label={t.hero.sceneLabel} />
        </div>
      </div>
    </section>
  );
}
