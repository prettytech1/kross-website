"use client";

import { motion } from "framer-motion";
import type { Service } from "@/content/services";

/**
 * A distinct drawn signature for each service line.
 * Lavender linework, one magenta accent. Animates when shown.
 */
const draw = (delay = 0) => ({
  initial: { pathLength: 0, opacity: 0 },
  animate: { pathLength: 1, opacity: 1 },
  transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] as const, delay },
});

const stroke = { stroke: "#C7B9E6", strokeWidth: 1.25, fill: "none", vectorEffect: "non-scaling-stroke" as const };

export function ServiceGlyph({ type }: { type: Service["glyph"] }) {
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden>
      {type === "web" && <Web />}
      {type === "ai" && <AI />}
      {type === "marketing" && <Marketing />}
      {type === "brand" && <Brand />}
    </svg>
  );
}

/** Layout grid & browser frame — structure, columns, modules */
function Web() {
  return (
    <g>
      <motion.rect x="40" y="40" width="320" height="220" {...stroke} {...draw(0)} />
      <motion.path d="M40 70 H360" {...stroke} {...draw(0.1)} />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={56 + i * 12} cy="55" r="3" fill="#C7B9E6" opacity="0.6" />
      ))}
      {[100, 160, 220, 280].map((x, i) => (
        <motion.path key={x} d={`M${x} 70 V260`} {...stroke} strokeOpacity={0.25} strokeDasharray="2 5" {...draw(0.2 + i * 0.05)} />
      ))}
      <motion.rect x="60" y="92" width="180" height="56" {...stroke} {...draw(0.35)} />
      <motion.rect x="60" y="164" width="84" height="76" {...stroke} {...draw(0.45)} />
      <motion.rect x="156" y="164" width="84" height="76" {...stroke} {...draw(0.5)} />
      <motion.rect
        x="256" y="92" width="84" height="148"
        fill="#E807F3"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        style={{ originY: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
      />
      <motion.path d="M72 110 H200 M72 124 H170" {...stroke} {...draw(0.6)} />
    </g>
  );
}

/** Connected nodes with a signal travelling the network */
function AI() {
  const nodes: [number, number][] = [
    [60, 150], [140, 80], [140, 220], [220, 150], [300, 70], [300, 230], [360, 150],
  ];
  const edges: [number, number][] = [
    [0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5], [4, 6], [5, 6], [1, 4], [2, 5],
  ];
  return (
    <g>
      {edges.map(([a, b], i) => (
        <motion.path
          key={i}
          d={`M${nodes[a][0]} ${nodes[a][1]} L${nodes[b][0]} ${nodes[b][1]}`}
          {...stroke}
          strokeOpacity={0.5}
          {...draw(i * 0.05)}
        />
      ))}
      {nodes.map(([x, y], i) => (
        <motion.circle
          key={i}
          cx={x}
          cy={y}
          r={i === 3 ? 10 : 6}
          fill={i === 3 ? "#E807F3" : "#0B0A12"}
          stroke={i === 3 ? "#E807F3" : "#C7B9E6"}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3 + i * 0.06, duration: 0.5 }}
        />
      ))}
      <motion.circle
        r="4"
        fill="#fff"
        initial={{ offsetDistance: "0%", opacity: 0 }}
        animate={{ offsetDistance: "100%", opacity: [0, 1, 1, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 0.8, ease: "easeInOut", delay: 1 }}
        style={{ offsetPath: "path('M60 150 L140 80 L220 150 L300 230 L360 150')" }}
      />
    </g>
  );
}

/** Funnel narrowing into a rising line */
function Marketing() {
  return (
    <g>
      <motion.path d="M40 60 H200 L160 120 H80 Z" {...stroke} {...draw(0)} />
      <motion.path d="M80 140 H160 L140 180 H100 Z" {...stroke} {...draw(0.15)} />
      <motion.path d="M120 200 V250" {...stroke} strokeDasharray="2 4" {...draw(0.3)} />
      <motion.path d="M40 250 H370" {...stroke} strokeOpacity={0.35} {...draw(0.3)} />
      <motion.path
        d="M210 240 L250 220 L280 228 L320 170 L360 90"
        stroke="#E807F3"
        strokeWidth="2.5"
        fill="none"
        vectorEffect="non-scaling-stroke"
        {...draw(0.5)}
      />
      {[
        [250, 220], [280, 228], [320, 170], [360, 90],
      ].map(([x, y], i) => (
        <motion.circle
          key={i}
          cx={x}
          cy={y}
          r="4"
          fill="#0B0A12"
          stroke="#E807F3"
          strokeWidth="2"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.9 + i * 0.12 }}
        />
      ))}
    </g>
  );
}

/** Identity system: mark construction, type and swatches */
function Brand() {
  return (
    <g>
      <motion.circle cx="120" cy="140" r="80" {...stroke} strokeOpacity={0.4} {...draw(0)} />
      <motion.path d="M40 140 H200 M120 60 V220" {...stroke} strokeOpacity={0.3} strokeDasharray="2 5" {...draw(0.1)} />
      <motion.path d="M80 200 L160 80 M110 200 L190 80" {...stroke} {...draw(0.25)} />
      <motion.polygon
        points="80,200 160,80 190,80 110,200"
        fill="#E807F3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.8 }}
      />
      <motion.text
        x="240"
        y="150"
        fill="#C7B9E6"
        fontSize="72"
        style={{ fontFamily: "var(--font-serif)", fontStyle: "italic" }}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.8 }}
      >
        Aa
      </motion.text>
      {["#E807F3", "#46207A", "#C7B9E6", "#FFFFFF"].map((c, i) => (
        <motion.rect
          key={c}
          x={240 + i * 30}
          y="190"
          width="22"
          height="22"
          fill={c}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.6 + i * 0.08 }}
        />
      ))}
    </g>
  );
}
