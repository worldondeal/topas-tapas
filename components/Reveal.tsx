"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

/** Playful scroll reveal — items pop in with a slight rotation, like stickers being placed. */
export default function Reveal({
  children,
  delay = 0,
  rotate = 0,
  y = 30,
  className,
}: {
  children: ReactNode;
  delay?: number;
  rotate?: number;
  y?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y, rotate: rotate * -1.5, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, rotate, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.34, 1.4, 0.64, 1] }}
    >
      {children}
    </motion.div>
  );
}
