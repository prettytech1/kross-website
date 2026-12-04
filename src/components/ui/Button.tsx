import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

type Variant = "primary" | "ghost" | "light" | "dark";

const base =
  "group relative isolate inline-flex items-center justify-center gap-3 overflow-hidden whitespace-nowrap font-mono text-[0.75rem] font-semibold uppercase tracking-[0.16em] transition-colors duration-500 ease-[var(--ease-out-expo)] h-[3.25rem] pl-6 pr-5";

const variants: Record<Variant, string> = {
  // Ink text on magenta → 5.4:1 contrast
  primary: "bg-magenta text-ink hover:text-white",
  ghost: "text-white ring-1 ring-inset ring-white/25 hover:ring-white hover:text-ink",
  light: "bg-white text-ink hover:text-white",
  dark: "bg-ink text-white hover:text-ink",
};

const fill: Record<Variant, string> = {
  primary: "bg-ink",
  ghost: "bg-white",
  light: "bg-ink",
  dark: "bg-magenta",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
  ariaLabel?: string;
};

function Inner({ children, variant }: { children: ReactNode; variant: Variant }) {
  return (
    <>
      {/* Wipe fill — rises with an angled leading edge on hover */}
      <span
        aria-hidden
        className={`absolute inset-0 translate-y-[101%] transition-transform duration-500 ease-[var(--ease-out-expo)] [clip-path:polygon(0_12%,100%_0,100%_100%,0_100%)] group-hover:translate-y-0 group-hover:[clip-path:polygon(0_0,100%_0,100%_100%,0_100%)] ${fill[variant]}`}
      />
      <span className="relative z-10">{children}</span>
      <ArrowUpRight
        aria-hidden
        className="relative z-10 size-4 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        strokeWidth={2}
      />
    </>
  );
}

export function Button({ href, children, variant = "primary", className = "", external, ariaLabel }: Props) {
  const cls = `${base} ${variants[variant]} ${className}`;
  const isExternal = external ?? /^https?:\/\//.test(href);
  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} aria-label={ariaLabel}>
        <Inner variant={variant}>{children}</Inner>
      </a>
    );
  }
  return (
    <Link href={href} className={cls} aria-label={ariaLabel}>
      <Inner variant={variant}>{children}</Inner>
    </Link>
  );
}

/** Understated inline link with an animated underline. */
export function TextLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  const external = /^https?:\/\//.test(href);
  const cls = `group inline-flex items-center gap-2 font-mono text-[0.75rem] font-semibold uppercase tracking-[0.16em] ${className}`;
  const content = (
    <>
      <span className="relative">
        {children}
        <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-100 bg-current transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-x-0 group-hover:origin-right" />
      </span>
      <ArrowUpRight aria-hidden className="size-3.5 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {content}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {content}
    </Link>
  );
}
