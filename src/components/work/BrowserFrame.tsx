import Image from "next/image";
import { domainOf } from "@/content/projects";

type Img = { src: string; alt: string; width: number; height: number };

/** A real screenshot inside a minimal browser chrome, with the live domain in the address bar. */
export function BrowserFrame({
  image,
  url,
  sizes,
  priority = false,
  tone = "dark",
  className = "",
}: {
  image: Img;
  url?: string;
  sizes: string;
  priority?: boolean;
  tone?: "dark" | "light";
  className?: string;
}) {
  const chrome =
    tone === "dark" ? "bg-ink-3 ring-white/10 text-white/50" : "bg-white ring-ink/10 text-ink/50 shadow-[0_30px_60px_-30px_rgba(11,10,18,0.35)]";
  return (
    <div className={`overflow-hidden ring-1 ${chrome} ${className}`}>
      <div className="flex h-8 items-center gap-3 px-3">
        <span aria-hidden className="flex gap-1.5">
          <span className="size-2 rounded-full bg-current opacity-50" />
          <span className="size-2 rounded-full bg-current opacity-50" />
          <span className="size-2 rounded-full bg-current opacity-50" />
        </span>
        {url && (
          <span className="flex min-w-0 flex-1 items-center gap-1.5 truncate font-mono text-[0.6875rem]">
            <svg aria-hidden viewBox="0 0 12 12" className="size-2.5 shrink-0 fill-current">
              <path d="M3 5V4a3 3 0 1 1 6 0v1h1v6H2V5h1Zm1.5 0h3V4a1.5 1.5 0 1 0-3 0v1Z" />
            </svg>
            {domainOf(url)}
          </span>
        )}
      </div>
      <div className="relative aspect-[8/5] overflow-hidden">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover object-top transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
        />
      </div>
    </div>
  );
}
