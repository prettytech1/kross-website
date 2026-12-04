import Image from "next/image";
import Link from "next/link";

/**
 * Kross logo, cut from the supplied artwork (public/brand).
 * Replace the PNGs with the official SVG export when available — same file names, no code changes.
 */
export function Logo({ size = "md", href = "/" }: { size?: "sm" | "md" | "lg"; href?: string | null }) {
  const h = { sm: 26, md: 32, lg: 56 }[size];
  const markW = Math.round((347 / 456) * h);
  const wordH = Math.round(h * 0.42);
  const wordW = Math.round((742 / 82) * wordH);

  const content = (
    <span className="flex items-center gap-3">
      <Image src="/brand/kross-mark.png" alt="" width={markW} height={h} priority className="h-auto" style={{ width: markW }} />
      <Image src="/brand/kross-wordmark.png" alt="Kross" width={wordW} height={wordH} priority className="h-auto" style={{ width: wordW }} />
    </span>
  );

  if (href === null) return content;
  return (
    <Link href={href} aria-label="Kross Innovation Technology — home" className="inline-flex">
      {content}
    </Link>
  );
}
