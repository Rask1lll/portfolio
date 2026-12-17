import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { Box, Cyl } from "./hero/iso";
import { LAV } from "./hero/kit";

// Маленький кирпичик в стиле hero: единственная изометрия в разделах.
export function SectionBrick() {
  return (
    <svg viewBox="-40 -26 76 60" aria-hidden className="block h-10 w-auto shrink-0 md:h-14">
      <Box o={[0, 0, 0]} s={[36, 36, 16]} f={LAV} />
      {[9, 27].flatMap((u) => [9, 27].map((v) => <Cyl key={`${u}-${v}`} x={u} y={v} z={16} r={4.5} h={3} f={LAV} />))}
    </svg>
  );
}

// Появление при прокрутке: один раз, без движения при prefers-reduced-motion.
export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const still = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={still ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

// Крупный плотный заголовок раздела капсом, как в референсе; цвет наследуется от раздела.
// aside — небольшая иллюстрация справа (на мобильном уходит под заголовок).
// mark — своя иллюстрация слева вместо кирпичика.
export function SectionTitle({ children, brick = true, mark, aside }: { children: ReactNode; brick?: boolean; mark?: ReactNode; aside?: ReactNode }) {
  return (
    <Reveal className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between md:mb-20">
      <h2 className="flex items-center gap-4 font-poster text-[2.6rem] leading-[0.92] uppercase md:gap-6 md:text-7xl lg:text-8xl">
        {mark ?? (brick && <SectionBrick />)}
        {children}
      </h2>
      {aside}
    </Reveal>
  );
}
