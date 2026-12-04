"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useEffect } from "react";

/**
 * Hero visual — the three blades of the Kross "K" rebuilt as dimensional planes.
 * Each blade has an extruded back face, a lit edge and its own parallax depth.
 * Construction lines extend the blade edges across the canvas: the brand's
 * 45° geometry, drawn like an engineering diagram.
 */

const ease = [0.16, 1, 0.3, 1] as const;

// Blade geometry (viewBox 0 0 800 1000) — all diagonals run at 45°
const STEM = "200,440 380,260 380,520 200,700";
const DIAGONAL = "520,420 720,420 200,940 200,740";
const LEG = "520,620 800,900 600,900 420,720";

function useDepth(px: MotionValue<number>, py: MotionValue<number>, depth: number) {
  const x = useTransform(px, (v) => v * depth);
  const y = useTransform(py, (v) => v * depth);
  return { x, y };
}

export function KrossPlanes({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 60, damping: 20 });
  const py = useSpring(my, { stiffness: 60, damping: 20 });

  useEffect(() => {
    if (reduce || !window.matchMedia("(pointer: fine)").matches) return;
    const onMove = (e: PointerEvent) => {
      mx.set((e.clientX / window.innerWidth - 0.5) * 2);
      my.set((e.clientY / window.innerHeight - 0.5) * 2);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, mx, my]);

  const back = useDepth(px, py, -10);
  const leg = useDepth(px, py, 8);
  const stem = useDepth(px, py, 14);
  const diag = useDepth(px, py, 22);

  const blade = (delay: number) => ({
    initial: { opacity: 0, x: -60, y: 60 },
    animate: { opacity: 1, x: 0, y: 0 },
    transition: { duration: 1.6, ease, delay },
  });

  return (
    <svg
      viewBox="0 0 800 1000"
      className={className}
      fill="none"
      aria-hidden
      focusable="false"
      style={{ overflow: "visible" }}
    >
      <defs>
        <linearGradient id="kp-face" x1="200" y1="940" x2="720" y2="420" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#8E059A" />
          <stop offset="0.55" stopColor="#E807F3" />
          <stop offset="1" stopColor="#F47BFA" />
        </linearGradient>
        <linearGradient id="kp-stem" x1="200" y1="700" x2="380" y2="260" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#7B0A88" />
          <stop offset="1" stopColor="#EE4DF7" />
        </linearGradient>
        <linearGradient id="kp-leg" x1="420" y1="720" x2="800" y2="900" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#3A0E52" />
          <stop offset="1" stopColor="#B406C2" />
        </linearGradient>
        <linearGradient id="kp-depth" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2B1046" />
          <stop offset="1" stopColor="#140A22" />
        </linearGradient>
        <linearGradient id="kp-sweep" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <clipPath id="kp-clip">
          <polygon points={STEM} />
          <polygon points={DIAGONAL} />
          <polygon points={LEG} />
        </clipPath>
      </defs>

      {/* Construction lines — extensions of each blade edge */}
      <motion.g style={back} stroke="#C7B9E6" strokeWidth="1" vectorEffect="non-scaling-stroke">
        {[
          "M-300 1240 L 940 0", // x+y=940
          "M-60 1200 L 1140 0", // x+y=1140
          "M-200 900 L 600 100", // x+y=700 (stem lower)
          "M200 -200 L 200 1300",
          "M380 -200 L 380 1300",
          "M-400 420 L 1300 420",
          "M-400 900 L 1300 900",
          "M120 220 L 1100 1200", // leg direction
        ].map((d, i) => (
          <motion.path
            key={d}
            d={d}
            strokeOpacity={i < 3 ? 0.16 : 0.09}
            strokeDasharray={i > 4 ? "3 7" : undefined}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.2, ease, delay: 0.2 + i * 0.08 }}
          />
        ))}
        {/* Registration marks at key intersections */}
        {[
          [200, 740],
          [720, 420],
          [380, 260],
          [600, 900],
        ].map(([cx, cy], i) => (
          <motion.g
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6 + i * 0.1 }}
          >
            <circle cx={cx} cy={cy} r="4" fill="#0B0A12" stroke="#C7B9E6" strokeOpacity="0.5" />
            <path d={`M${cx - 12} ${cy} H${cx + 12} M${cx} ${cy - 12} V${cy + 12}`} strokeOpacity="0.35" />
          </motion.g>
        ))}
      </motion.g>

      {/* Extruded depth faces */}
      <motion.g style={back}>
        <motion.g {...blade(0.25)}>
          <g transform="translate(26 30)" fill="url(#kp-depth)">
            <polygon points={LEG} />
            <polygon points={STEM} />
            <polygon points={DIAGONAL} />
          </g>
        </motion.g>
      </motion.g>

      {/* Leg — sits behind the diagonal, as in the mark */}
      <motion.g style={leg}>
        <motion.g {...blade(0.45)}>
          <polygon points={LEG} fill="url(#kp-leg)" />
        </motion.g>
      </motion.g>

      <motion.g style={stem}>
        <motion.g {...blade(0.55)}>
          <polygon points={STEM} fill="url(#kp-stem)" />
          <path d="M200 440 L380 260" stroke="#fff" strokeOpacity="0.55" strokeWidth="1.5" />
        </motion.g>
      </motion.g>

      <motion.g style={diag}>
       <motion.g {...blade(0.7)}>
        <polygon points={DIAGONAL} fill="url(#kp-face)" />
        <path d="M200 740 L520 420 H720" stroke="#fff" strokeOpacity="0.6" strokeWidth="1.5" />
        {/* Light sweep across the blades */}
        {(
          <g clipPath="url(#kp-clip)">
            <motion.rect
              y="200"
              width="220"
              height="800"
              fill="url(#kp-sweep)"
              style={{ mixBlendMode: "overlay" }}
              initial={{ x: -300 }}
              animate={{ x: 1000 }}
              transition={{ duration: 2.8, ease: "easeInOut", delay: 2.2, repeat: Infinity, repeatDelay: 6 }}
            />
          </g>
        )}
       </motion.g>
      </motion.g>
    </svg>
  );
}
