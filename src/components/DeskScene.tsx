import { Box, Cyl, plane, pr, pts, type Faces } from "./hero/iso";
import { GRAY, WHITE } from "./hero/kit";

// Статичная иллюстрация у заголовка «Обо мне»: ноутбук в изометрии hero и рядом кружка с растением.
// На экране узнаваемая Figma без текста: панель инструментов, слои слева, свойства справа,
// холст с тремя фреймами; один фрейм в голубой рамке выделения с хэндлами и лаймовой бирочкой размера.
// Предметы белые и светло-серые, экран ультрамарином, лайм только в бирочке и листьях. Тени едва заметные.
const ULTRA = "#4329c7";
const PANEL = "#2e1c95";
const BAR = "#1b1060";
const LIME = "#b5dc3f";
const SELECT = "#8fb2ff";
const W = 200; // ширина ноутбука
const D = 136; // глубина основания
const B = 8; // толщина основания
const H = 128; // высота крышки
const BASE: Faces = { ...GRAY, edge: "#ffffff" }; // светлая фаска по верхнему краю основания
const LID: Faces = { ...WHITE, edge: "#ffffff" };

const shade = (x: number, y: number, w: number, d: number) => (
  <polygon points={pts([x + 8, y + 8, 0], [x + w + 8, y + 8, 0], [x + w + 8, y + d + 8, 0], [x + 8, y + d + 8, 0])} fill={ULTRA} opacity={0.14} />
);

const stripes = (x: number, y0: number, n: number, w: number) =>
  Array.from({ length: n }, (_, k) => <rect key={k} x={x} y={y0 + k * 9} width={w - (k % 3) * 6} height={3.5} rx={1.75} fill="#ffffff" opacity={0.35} />);

function Screen() {
  // Холст 120 × 106 в координатах экрана; фрейм-страница: шапка, картинка с крестом, строки текста.
  const sel = { x: 46, y: 22, w: 52, h: 68 };
  return (
    <g>
      <rect x={6} y={6} width={W - 12} height={H - 12} rx={3} fill={ULTRA} />
      <rect x={6} y={6} width={W - 12} height={10} rx={3} fill={BAR} />
      {[12, 20, 28].map((x) => (
        <rect key={x} x={x} y={9} width={5} height={4} rx={1} fill="#ffffff" opacity={0.5} />
      ))}
      <rect x={6} y={16} width={34} height={H - 22} fill={PANEL} />
      {stripes(10, 22, 9, 26)}
      <rect x={W - 40} y={16} width={34} height={H - 22} fill={PANEL} />
      {stripes(W - 36, 22, 4, 26)}
      <rect x={W - 36} y={62} width={11} height={11} rx={2} fill="#ffffff" opacity={0.45} />
      <rect x={W - 22} y={62} width={11} height={11} rx={2} fill="#ffffff" opacity={0.25} />
      {stripes(W - 36, 82, 3, 26)}
      {/* фрейм-страница */}
      <rect x={48} y={24} width={48} height={64} rx={2} fill="#ffffff" />
      <rect x={51} y={27} width={42} height={6} rx={1} fill="#d9d7d0" />
      <rect x={51} y={36} width={42} height={24} rx={1} fill="#e6e5e1" />
      <path d="M51 36 L93 60 M93 36 L51 60" stroke="#c6c3d6" strokeWidth={1} />
      {[64, 70, 76].map((y, k) => (
        <rect key={y} x={51} y={y} width={36 - k * 8} height={3} rx={1.5} fill="#c6c3d6" />
      ))}
      {/* ещё два фрейма */}
      <rect x={104} y={24} width={48} height={36} rx={2} fill="#ffffff" opacity={0.85} />
      <rect x={107} y={27} width={42} height={5} rx={1} fill="#d9d7d0" />
      <rect x={104} y={66} width={48} height={46} rx={2} fill="#ffffff" opacity={0.7} />
      <rect x={107} y={70} width={24} height={16} rx={1} fill="#e6e5e1" />
      {/* выделение: рамка, угловые хэндлы, лаймовая бирочка размера (без текста) */}
      <rect x={sel.x} y={sel.y} width={sel.w} height={sel.h} fill="none" stroke={SELECT} strokeWidth={1.2} />
      {[
        [sel.x, sel.y],
        [sel.x + sel.w, sel.y],
        [sel.x, sel.y + sel.h],
        [sel.x + sel.w, sel.y + sel.h],
      ].map(([hx, hy]) => (
        <rect key={`${hx}-${hy}`} x={hx - 2} y={hy - 2} width={4} height={4} fill="#ffffff" stroke={SELECT} strokeWidth={0.8} />
      ))}
      <rect x={sel.x + sel.w / 2 - 10} y={sel.y + sel.h + 4} width={20} height={6} rx={2} fill={LIME} />
    </g>
  );
}

function Laptop() {
  return (
    <g>
      {shade(0, 0, W, D)}
      {/* крышка с толщиной и экран на её передней грани */}
      <Box o={[0, -6, B]} s={[W, 6, H]} f={LID} />
      <g transform={plane("left", [0, 0, B + H])}>
        <Screen />
      </g>
      {/* шарнир между крышкой и основанием */}
      <Box o={[30, -2, B - 2]} s={[W - 60, 4, 4]} f={{ top: "#c6c3d6", left: "#aeabc0", right: "#9b97b8" }} />
      {/* основание: клавиатура рядами плашек и тачпад */}
      <Box o={[0, 0, 0]} s={[W, D, B]} f={BASE} />
      <g transform={plane("top", [0, 0, B])}>
        {Array.from({ length: 4 }, (_, r) =>
          Array.from({ length: 13 }, (_, c) => <rect key={`${r}-${c}`} x={14 + c * 13.6} y={12 + r * 12} width={10.5} height={8.5} rx={1.5} fill="#ffffff" />)
        )}
        <rect x={44} y={60} width={112} height={8.5} rx={1.5} fill="#ffffff" />
        <rect x={70} y={80} width={60} height={42} rx={4} fill="#d9d7d0" />
      </g>
    </g>
  );
}

function Plant() {
  const [px, py] = pr([246, 22, 22]);
  const leaf = (cx: number, cy: number, rot: number) => <ellipse cx={cx} cy={cy} rx={6.5} ry={15} transform={`rotate(${rot} ${cx} ${cy})`} fill={LIME} />;
  return (
    <g>
      {shade(232, 8, 28, 28)}
      <Cyl x={246} y={22} z={0} r={14} h={22} f={WHITE} />
      {leaf(px - 10, py - 15, -30)}
      {leaf(px + 10, py - 16, 28)}
      {leaf(px, py - 24, 0)}
    </g>
  );
}

function Mug() {
  const [mx, my] = pr([238, 112, 0]);
  return (
    <g>
      {shade(225, 99, 26, 26)}
      <Cyl x={238} y={112} z={0} r={13} h={28} f={WHITE} />
      <ellipse cx={mx} cy={my - 28} rx={12} ry={7} fill="#c6c3d6" />
      <path d={`M${mx + 15} ${my - 22} q10 1 10 9 t-9 9`} fill="none" stroke="#e3e2dd" strokeWidth={4.5} strokeLinecap="round" />
    </g>
  );
}

export default function DeskScene({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="-130 -150 370 340" aria-hidden className={`block h-auto ${className}`}>
      <Laptop />
      <Plant />
      <Mug />
    </svg>
  );
}
