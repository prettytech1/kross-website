import type { ReactNode } from "react";

/** Section label: index number + name, set in mono. */
export function Eyebrow({
  index,
  children,
  className = "",
  tone = "dark",
}: {
  index?: string;
  children: ReactNode;
  className?: string;
  tone?: "dark" | "light";
}) {
  const muted = tone === "dark" ? "text-lavender/70" : "text-smoke";
  return (
    <p className={`t-eyebrow flex items-center gap-3 ${muted} ${className}`}>
      {index && <span className={tone === "dark" ? "text-magenta" : "text-magenta-deep"}>{index}</span>}
      {index && <span aria-hidden className="h-px w-8 bg-current opacity-40" />}
      <span>{children}</span>
    </p>
  );
}
