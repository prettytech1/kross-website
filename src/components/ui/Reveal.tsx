"use client";

import { motion, type Variants } from "framer-motion";
import type { ElementType, ReactNode } from "react";

const ease = [0.16, 1, 0.3, 1] as const;

/** Fade + rise on first entry into the viewport. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 1, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

const lineParent: Variants = {
  hidden: {},
  show: (delay: number = 0) => ({ transition: { staggerChildren: 0.09, delayChildren: delay } }),
};
const lineChild: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 1.1, ease } },
};

/** Masked line-by-line reveal for display headlines. Each array item is one visual line. */
export function LineReveal({
  lines,
  className,
  lineClassName = "",
  as: Tag = "h2",
  animateOnMount = false,
  delay = 0,
  label,
}: {
  lines: ReactNode[];
  className?: string;
  lineClassName?: string;
  as?: ElementType;
  animateOnMount?: boolean;
  delay?: number;
  label?: string;
}) {
  const trigger = animateOnMount
    ? { animate: "show" as const }
    : { whileInView: "show" as const, viewport: { once: true, margin: "0px 0px -10% 0px" } };
  return (
    <Tag className={className} aria-label={label}>
      <motion.span
        className="block"
        initial="hidden"
        {...trigger}
        variants={lineParent}
        custom={delay}
        aria-hidden={label ? true : undefined}
      >
        {lines.map((line, i) => (
          <span key={i} className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
            <motion.span className={`block ${lineClassName}`} variants={lineChild}>
              {line}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
