import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { Box, plane, pts, type Faces } from "./iso";
import { Brick, DEEP, GRAY, SOFT, WHITE, type Part } from "./kit";

// Одно крупное окно браузера: блоки сайта по одному опускаются и защёлкиваются на места,
// потом сцена только слегка «дышит». Кода, вайрфреймов и рамок нет.
const W = 480;
const D = 400;
const PLATE: Faces = { top: "#2e1c95", left: "#24157d", right: "#1b1060", edge: "#5a40e0" };

type Block = { id: string; x: number; y: number; w: number; d: number; h: number; f: Faces; top: ReactNode };

const bars = (list: [number, number, number, number][], fill: string, opacity = 1) =>
  list.map(([x, y, w, h]) => <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx={h / 2} fill={fill} opacity={opacity} />);

const cardTop = (
  <>
    <rect x={8} y={8} width={118} height={40} rx={5} fill="#d9d7d0" />
    {bars([[8, 56, 80, 6]], DEEP, 0.7)}
    {bars([[8, 68, 54, 6]], SOFT)}
  </>
);

// Порядок массива = порядок сборки (сзади вперёд, так опускающийся блок не прячется за уже стоящими).
const BLOCKS: Block[] = [
  {
    id: "header", x: 20, y: 52, w: 440, d: 28, h: 14, f: WHITE,
    top: <><rect x={10} y={7} width={16} height={14} rx={4} fill={DEEP} />{bars([[290, 11, 38, 6], [336, 11, 38, 6], [382, 11, 38, 6]], SOFT)}</>,
  },
  {
    id: "hero", x: 20, y: 96, w: 220, d: 80, h: 18, f: WHITE,
    top: <>{bars([[12, 12, 170, 12], [12, 30, 120, 12]], DEEP, 0.85)}{bars([[12, 52, 180, 6], [12, 64, 120, 6]], SOFT)}</>,
  },
  {
    id: "image", x: 256, y: 96, w: 204, d: 140, h: 22, f: GRAY,
    top: (
      <>
        <rect x={8} y={8} width={188} height={124} rx={7} fill="#d9d7d0" />
        <circle cx={150} cy={36} r={12} fill="#fdfcff" />
        <polygon points="14,126 70,58 106,98 128,80 190,126" fill="#aeabc0" />
      </>
    ),
  },
  {
    id: "button", x: 20, y: 192, w: 120, d: 30, h: 16, f: WHITE,
    top: <><rect x={10} y={6} width={100} height={18} rx={9} fill={DEEP} />{bars([[34, 12, 52, 6]], "#fdfcff", 0.9)}</>,
  },
  ...[20, 173, 326].map((x, i): Block => ({ id: `card${i}`, x, y: 252, w: 134, d: 84, h: 18, f: i === 1 ? GRAY : WHITE, top: cardTop })),
  {
    id: "footer", x: 20, y: 352, w: 440, d: 28, h: 12, f: GRAY,
    top: bars([[12, 11, 40, 6], [60, 11, 40, 6], [108, 11, 40, 6]], SOFT),
  },
];

// Свободные кирпичики плотно вокруг окна: над правым и левым задними краями и справа внизу.
// Кадр (viewBox) охватывает их с запасом ~24, поэтому ничего не обрезается и сцена крупнее.
const SPARES: Part[] = [
  { id: "modal", o: [225, -170, 120], s: [100, 70, 30], f: WHITE, code: "<Modal />", studs: true },
  { id: "input", o: [-108, 218, 60], s: [110, 34, 22], f: WHITE, code: "<Input />" },
  { id: "avatar", o: [560, 300, -14], s: [100, 40, 26], f: GRAY, code: "<Avatar />", studs: true },
];

const START = 0.4; // с
const STEP = 0.28; // с между блоками
const DROP = 90; // насколько высоко блок висит перед падением
const DONE = START + BLOCKS.length * STEP + 0.7;

function Breath({ amp, period, still, children }: { amp: number; period: number; still: boolean; children: ReactNode }) {
  return (
    <motion.g
      animate={still ? undefined : { y: [0, -amp, 0] }}
      transition={{ duration: period, repeat: Infinity, ease: "easeInOut", delay: DONE }}
    >
      {children}
    </motion.g>
  );
}

export default function WindowScene({ label, className = "" }: { label: string; className?: string }) {
  const still = !!useReducedMotion();
  return (
    <svg viewBox="-370 -150 820 690" role="img" aria-label={label} className={`pointer-events-none block h-auto w-full ${className}`}>
      <Breath amp={6} period={6} still={still}>
        <Box o={[0, 0, -14]} s={[W, D, 14]} f={PLATE} />
        <g transform={plane("top", [0, 0, 0])}>
          <rect x={8} y={6} width={464} height={30} rx={7} fill="#e6e5e1" />
          {["#aeabc0", "#ffffff", "#c6c3d6"].map((c, i) => (
            <circle key={c} cx={24 + i * 15} cy={21} r={4.5} fill={c} />
          ))}
          <rect x={76} y={12} width={380} height={18} rx={9} fill="#fdfcff" />
          <rect x={90} y={18} width={130} height={6} rx={3} fill={SOFT} />
        </g>
        {BLOCKS.map((b, i) => {
          const block = (
            <>
              <Box o={[b.x, b.y, 0]} s={[b.w, b.d, b.h]} f={b.f} />
              <g transform={plane("top", [b.x, b.y, b.h])}>{b.top}</g>
            </>
          );
          if (still) return <g key={b.id}>{block}</g>;
          const delay = START + i * STEP;
          return (
            <motion.g
              key={b.id}
              initial={{ y: -DROP, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 16, delay, opacity: { duration: 0.2, delay } }}
            >
              {block}
              {/* короткий блик в момент, когда блок встал на место */}
              <motion.polygon
                points={pts([b.x, b.y, b.h], [b.x + b.w, b.y, b.h], [b.x + b.w, b.y + b.d, b.h], [b.x, b.y + b.d, b.h])}
                fill="#ffffff"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.55, 0] }}
                transition={{ duration: 0.6, delay: delay + 0.28 }}
              />
            </motion.g>
          );
        })}
      </Breath>
      {SPARES.map((p, i) => (
        <Breath key={p.id} amp={4} period={5 + i * 0.9} still={still}>
          <Brick p={p} />
        </Breath>
      ))}
    </svg>
  );
}
