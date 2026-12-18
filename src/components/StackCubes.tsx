import type { ReactNode } from "react";
import { Box, plane, pts, type V3 } from "./hero/iso";
import { GRAY, WHITE } from "./hero/kit";

// Иллюстрация у заголовка «Стек»: три кубика в ряд и один сверху, как кирпичики hero.
// На передних гранях линейные значки инструментов: код, гаечный ключ, перо Figma, терминал.
// Кубики белые и светло-серые, значки ультрамарином; тонкий чёрный контур держит их на лаймовом фоне.
const ULTRA = "#4329c7";
const COAL = "#111113";
const S = 40; // ребро кубика

const ICONS: Record<string, ReactNode> = {
  code: <path d="M14 13 L8 20 L14 27 M26 13 L32 20 L26 27" />,
  wrench: (
    <>
      <path d="M11 29 L21 19" />
      <circle cx={25} cy={15} r={5.5} />
    </>
  ),
  pen: (
    <>
      <path d="M20 8 L28 21 L20 31 L12 21 Z M20 8 V19" />
      <circle cx={20} cy={21} r={2} />
    </>
  ),
  terminal: (
    <>
      <rect x={8} y={10} width={24} height={20} rx={2.5} />
      <path d="M12 16 L16 20 L12 24 M19 25 H26" />
    </>
  ),
};

function Cube({ o: [x, y, z], light, icon }: { o: V3; light?: boolean; icon: string }) {
  const outline = (a: V3[]) => <polygon points={pts(...a)} fill="none" stroke={COAL} strokeWidth={1.2} strokeLinejoin="round" />;
  return (
    <g>
      <Box o={[x, y, z]} s={[S, S, S]} f={light ? WHITE : GRAY} />
      {outline([[x, y, z + S], [x + S, y, z + S], [x + S, y + S, z + S], [x, y + S, z + S]])}
      {outline([[x, y + S, z], [x + S, y + S, z], [x + S, y + S, z + S], [x, y + S, z + S]])}
      {outline([[x + S, y, z], [x + S, y + S, z], [x + S, y + S, z + S], [x + S, y, z + S]])}
      <g transform={plane("left", [x, y + S, z + S])} fill="none" stroke={ULTRA} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round">
        {ICONS[icon]}
      </g>
    </g>
  );
}

export default function StackCubes({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="-42 -66 166 160" aria-hidden className={`block h-auto w-auto shrink-0 ${className}`}>
      <Cube o={[0, 0, 0]} icon="code" light />
      <Cube o={[S + 4, 0, 0]} icon="wrench" />
      <Cube o={[2 * S + 8, 0, 0]} icon="terminal" light />
      <Cube o={[S + 4, 0, S]} icon="pen" light />
    </svg>
  );
}
