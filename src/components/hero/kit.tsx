import { Box, Cyl, plane, type Faces, type V3 } from "./iso";

// Палитра сцены на ультрамариновой обложке: только белые и светло-серые блоки,
// тени тёмным ультрамарином (без чёрного). Лайма в сцене нет: в hero он только у кнопки.
// LAV остался только для кирпичика у заголовков разделов.
export const DEEP = "#4329c7";
export const SOFT = "#b4b2c2";
export const WHITE: Faces = { top: "#ffffff", left: "#e3e2dd", right: "#c6c3d6" };
export const GRAY: Faces = { top: "#e6e5e1", left: "#cfcdc6", right: "#aeabc0" };
export const LAV: Faces = { top: "#d8cefa", left: "#c0b2ef", right: "#a696e2" };
const TAG = "#1b1060";

export type Part = { id: string; o: V3; s: V3; f: Faces; code: string; studs?: boolean };

// Подпись на передней грани: белый моноширинный текст на тёмно-ультрамариновой плашке.
function Label({ p }: { p: Part }) {
  const [x, y, z] = p.o;
  const [, d, h] = p.s;
  const th = Math.min(16, h - 6);
  const fs = th * 0.7;
  return (
    <g transform={plane("left", [x, y + d, z + h])}>
      <rect x={10} y={2} width={p.code.length * fs * 0.6 + 12} height={th} rx={3} fill={TAG} />
      <text x={16} y={2 + th / 2 + fs * 0.36} fontSize={fs} fontFamily="ui-monospace, Consolas, monospace" fill="#ffffff" style={{ whiteSpace: "pre" }}>
        {p.code}
      </text>
    </g>
  );
}

export function Brick({ p }: { p: Part }) {
  const [x, y, z] = p.o;
  const [w, d, h] = p.s;
  const studs: [number, number][] = [];
  if (p.studs) for (let u = x + 18; u < x + w; u += 36) for (let v = y + 18; v < y + d; v += 36) studs.push([u, v]);
  return (
    <g data-brick={p.id}>
      <Box o={p.o} s={p.s} f={p.f} />
      {studs.map(([u, v]) => (
        <Cyl key={`${u}-${v}`} x={u} y={v} z={z + h} r={7} h={4} f={p.f} />
      ))}
      <Label p={p} />
    </g>
  );
}
