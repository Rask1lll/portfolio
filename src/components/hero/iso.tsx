// Изометрия: x уходит вправо-вниз, y влево-вниз, z вверх.
const C = 0.8660254;
const S = 0.5;
export type V3 = [number, number, number];
export const pr = ([x, y, z]: V3) => [(x - y) * C, (x + y) * S - z];
export const pts = (...v: V3[]) => v.map((p) => pr(p).map((n) => n.toFixed(1)).join(",")).join(" ");
export const line = (v: V3[]) => "M" + v.map((p) => pr(p).map((n) => n.toFixed(1)).join(" ")).join(" L");
// Матрица, кладущая плоскую 2D-разметку на грань; начало координат в верхнем левом углу грани.
// top: u вдоль x, v вдоль y. left (грань +y): u вдоль x, v вниз. right (грань +x): u вдоль -y, v вниз.
export const plane = (face: "top" | "left" | "right", o: V3) => {
  const [X, Y] = pr(o);
  const m = face === "top" ? [C, S, -C, S] : face === "left" ? [C, S, 0, 1] : [C, -S, 0, 1];
  return `matrix(${m.join(" ")} ${X.toFixed(1)} ${Y.toFixed(1)})`;
};

export type Faces = { top: string; left: string; right: string; edge?: string };

export function Box({ o: [x, y, z], s: [w, d, h], f }: { o: V3; s: V3; f: Faces }) {
  return (
    <g>
      <polygon points={pts([x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h])} fill={f.right} />
      <polygon points={pts([x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h])} fill={f.left} />
      <polygon points={pts([x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h])} fill={f.top} />
      {f.edge && (
        <polyline
          points={pts([x, y + d, z + h], [x + w, y + d, z + h], [x + w, y, z + h])}
          fill="none"
          stroke={f.edge}
          strokeLinejoin="round"
        />
      )}
    </g>
  );
}

// Вертикальный цилиндр (шип конструктора) с центром основания (x, y, z).
export function Cyl({ x, y, z, r, h, f }: { x: number; y: number; z: number; r: number; h: number; f: Faces }) {
  const [X, Yb] = pr([x, y, z]);
  const rx = r * 1.2247;
  const ry = r * 0.7071;
  return (
    <g>
      <ellipse cx={X} cy={Yb} rx={rx} ry={ry} fill={f.right} />
      <rect x={X - rx} y={Yb - h} width={rx * 2} height={h} fill={f.left} />
      <ellipse cx={X} cy={Yb - h} rx={rx} ry={ry} fill={f.top} />
    </g>
  );
}
