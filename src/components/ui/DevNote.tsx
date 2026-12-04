import type { ReactNode } from "react";

/**
 * Visible only during `npm run dev`. Marks content that still needs real information.
 * Never renders in production builds.
 */
export function DevNote({ children, className = "" }: { children: ReactNode; className?: string }) {
  if (process.env.NODE_ENV !== "development") return null;
  return (
    <span
      className={`inline-flex items-center gap-1.5 border border-dashed border-amber-400/70 bg-amber-400/10 px-2 py-1 font-mono text-[0.625rem] uppercase tracking-[0.12em] text-amber-300 ${className}`}
    >
      To add · {children}
    </span>
  );
}
