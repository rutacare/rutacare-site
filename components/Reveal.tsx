"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Мягкое появление блока при попадании в экран (Framer Motion).
 * По умолчанию всплывает снизу; x < 0 — выезжает слева, x > 0 — справа.
 */
export default function Reveal({
  children,
  delay = 0,
  y = 30,
  x = 0,
  duration = 0.7,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  x?: number;
  duration?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: x ? 0 : y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
