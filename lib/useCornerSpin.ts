"use client";

import { useCallback, useState } from "react";

/*
  «Капля» — круг с одним острым углом.
  Без мышки капля статична. Навели мышку — острый угол переходит
  по диагонали в противоположный угол (например, правый нижний → левый верхний),
  вместе с ним прямая сторона переезжает с одной стороны на другую.
  Мышку убрали — капля возвращается в исходную форму.

  Углы в порядке CSS border-radius: 0 — левый верхний, 1 — правый верхний,
  2 — правый нижний, 3 — левый нижний.
*/

export type Corner = 0 | 1 | 2 | 3;

export function dropRadius(corner: Corner, sharp: string) {
  return [0, 1, 2, 3].map((i) => (i === corner ? sharp : "50%")).join(" ");
}

export function useCornerSpin(start: Corner) {
  const [hovered, setHovered] = useState(false);
  const corner = (hovered ? (start + 2) % 4 : start) as Corner;

  const onMouseEnter = useCallback(() => setHovered(true), []);
  const onMouseLeave = useCallback(() => setHovered(false), []);

  return { corner, onMouseEnter, onMouseLeave };
}
