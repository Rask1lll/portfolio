import { useEffect, useState } from "react";
import { TbArrowUp, TbArrowUpRight, TbBrandGithub, TbBrandLinkedin, TbBrandTelegram, TbCheck, TbCopy } from "react-icons/tb";
import { EMAIL, GITHUB, LINKEDIN, TELEGRAM } from "../data";
import { useLang } from "../i18n";
import { Reveal, SectionTitle } from "./ui";

// Финал на ультрамарине: лаймовый email крупно (контраст около 5,5:1), лаймовая кнопка копирования и две ссылки.
export default function Contacts() {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(id);
  }, [copied]);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
    } catch {
      // Буфер обмена недоступен (не https или запрет браузера): email остаётся ссылкой mailto.
    }
  };
  const links = [
    { href: TELEGRAM, label: "Telegram", Icon: TbBrandTelegram },
    { href: LINKEDIN, label: "LinkedIn", Icon: TbBrandLinkedin },
    { href: GITHUB, label: "github.com/Rask1lll", Icon: TbBrandGithub },
  ];
  return (
    <section id="contacts" className="scroll-mt-14 bg-ultra py-24 text-fog md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionTitle>{t.contacts.title}</SectionTitle>
        <Reveal>
          <p className="max-w-xl text-lg text-fog/90">{t.contacts.lead}</p>
          <a
            href={`mailto:${EMAIL}`}
            className="mt-8 inline-block font-poster text-base leading-tight [overflow-wrap:anywhere] text-lime decoration-fog decoration-2 underline-offset-8 hover:underline min-[400px]:text-xl sm:text-4xl lg:text-6xl"
          >
            {EMAIL}
          </a>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <button
              type="button"
              onClick={copy}
              aria-label={t.contacts.copyLabel}
              className="inline-flex h-12 items-center gap-2 rounded-xl bg-lime px-5 font-semibold text-coal transition-colors hover:bg-fog"
            >
              {copied ? <TbCheck aria-hidden className="size-5" /> : <TbCopy aria-hidden className="size-5" />}
              <span aria-live="polite">{copied ? t.contacts.copied : t.contacts.copy}</span>
            </button>
            {links.map(({ href, label, Icon }) => (
              <a key={href} href={href} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 text-lg text-fog hover:text-lime">
                <Icon aria-hidden className="size-6" />
                {label}
                <TbArrowUpRight aria-hidden className="size-4 text-lime" />
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="bg-coal">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-6 text-sm text-fog/75 md:px-8">
        <p>
          {t.footer.name}, {new Date().getFullYear()}
        </p>
        <a href="#top" className="inline-flex items-center gap-1.5 hover:text-orange">
          {t.footer.top}
          <TbArrowUp aria-hidden className="size-4" />
        </a>
      </div>
    </footer>
  );
}
