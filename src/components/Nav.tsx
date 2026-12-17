import { useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";
import { TbMenu2, TbX } from "react-icons/tb";
import { LANGS, useLang } from "../i18n";

// Тонкая фиксированная шапка: прозрачная наверху, с подложкой и размытием после прокрутки.
export default function Nav() {
  const { t, lang, setLang } = useLang();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setSolid(y > 12));

  const links = [
    ["#about", t.nav.about],
    ["#projects", t.nav.projects],
    ["#stack", t.nav.stack],
    ["#contacts", t.nav.contacts],
  ];
  const filled = solid || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b text-paper transition-colors duration-300 ${
        filled ? "border-fog/10 bg-coal/95" : "border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-14 max-w-7xl items-center gap-6 px-5 md:px-8">
        <a href="#top" className="font-semibold tracking-tight" onClick={() => setOpen(false)}>
          Rassul Satpekov
        </a>
        <ul className="ml-auto hidden items-center gap-7 text-sm text-lilac md:flex">
          {links.map(([href, label]) => (
            <li key={href}>
              <a href={href} className="transition-colors hover:text-orange">
                {label}
              </a>
            </li>
          ))}
        </ul>
        {/* три языка: отдельные кнопки, выбранная отмечена aria-pressed */}
        <div role="group" aria-label={t.nav.langLabel} className="ml-auto flex h-8 items-center rounded-full border border-white/15 p-0.5 text-xs font-medium md:ml-0">
          {LANGS.map(([l, label]) => (
            <button
              key={l}
              type="button"
              lang={l}
              aria-pressed={l === lang}
              onClick={() => setLang(l)}
              className={`rounded-full px-2.5 py-1 transition-colors ${l === lang ? "bg-paper text-accent-ink" : "text-lilac hover:text-paper"}`}
            >
              {label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
          className="-mr-2 grid size-10 place-items-center rounded-lg md:hidden"
        >
          {open ? <TbX aria-hidden className="size-6" /> : <TbMenu2 aria-hidden className="size-6" />}
        </button>
      </nav>
      {open && (
        <ul id="mobile-menu" className="border-t border-fog/10 px-5 pb-4 md:hidden">
          {links.map(([href, label]) => (
            <li key={href}>
              <a href={href} onClick={() => setOpen(false)} className="block py-3 text-lg text-fog hover:text-orange">
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
