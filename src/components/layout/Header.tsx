"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useEffect, useState } from "react";
import { site, whatsappHref } from "@/content/site";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";

const ease = [0.16, 1, 0.3, 1] as const;

export function Header() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > 320 && y > prev && !open);
  });

  // Close menu on navigation (adjust state during render, per React guidance)
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Lock scroll + Escape to close
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const wa = whatsappHref();

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[70] -translate-y-24 bg-magenta px-4 py-2 font-mono text-xs uppercase tracking-widest text-ink focus:translate-y-0"
      >
        Skip to content
      </a>

      <motion.header
        initial={{ y: -100 }}
        animate={{ y: hidden ? -100 : 0 }}
        transition={{ duration: 0.6, ease }}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
          scrolled || open || pathname.startsWith("/contact")
            ? "border-b border-white/[0.07] bg-ink/85 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="wrap flex h-[4.5rem] items-center justify-between lg:h-20">
          <Logo size="sm" />

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {site.nav.slice(1).map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="group relative px-4 py-2 text-[0.8125rem] font-medium tracking-[0.01em] text-white/75 transition-colors hover:text-white aria-[current=page]:text-white"
                  >
                    {item.label}
                    <span className="absolute inset-x-4 -bottom-0.5 h-px origin-left scale-x-0 bg-magenta transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-x-100 group-aria-[current=page]:scale-x-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <span className="hidden sm:block">
              <Button href="/contact" className="!h-11">
                Start a project
              </Button>
            </span>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="relative flex h-11 items-center gap-3 pl-3 pr-1 font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-white lg:hidden"
            >
              <span>{open ? "Close" : "Menu"}</span>
              <span aria-hidden className="relative block h-3 w-6">
                <span
                  className={`absolute left-0 top-0 h-px w-6 bg-white transition-transform duration-500 ease-[var(--ease-out-expo)] ${
                    open ? "translate-y-1.5 rotate-45" : ""
                  }`}
                />
                <span
                  className={`absolute bottom-0 right-0 h-px bg-magenta transition-all duration-500 ease-[var(--ease-out-expo)] ${
                    open ? "w-6 -translate-y-1.5 -rotate-45 bg-white" : "w-4"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      {/* ——— Mobile / tablet menu ——— */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-40 flex flex-col bg-ink pt-[4.5rem] lg:hidden"
            initial={{ clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" }}
            animate={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
            exit={{ clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" }}
            transition={{ duration: 0.7, ease }}
          >
            {/* K-angle blade, quiet backdrop */}
            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 bottom-0 h-[70%] w-[60%] origin-bottom-left -skew-x-[38deg] bg-gradient-to-t from-violet/80 to-transparent"
            />
            <nav aria-label="Mobile" className="wrap relative flex-1 overflow-y-auto py-8">
              <ul className="space-y-1">
                {site.nav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease, delay: 0.15 + i * 0.05 }}
                  >
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className="group flex items-baseline gap-4 py-2"
                    >
                      <span className="t-eyebrow w-6 text-lavender/50 group-aria-[current=page]:text-magenta">
                        0{i + 1}
                      </span>
                      <span className="t-heading text-[clamp(2rem,9vw,3.75rem)] text-white transition-colors group-hover:text-magenta group-aria-[current=page]:text-magenta">
                        {item.label}
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <motion.div
              className="wrap relative flex flex-col gap-4 border-t border-white/10 py-6 sm:flex-row sm:items-center sm:justify-between"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <p className="t-eyebrow text-lavender/60">{site.tagline}</p>
              <div className="flex flex-wrap gap-3">
                {wa && (
                  <Button href={wa} variant="ghost" className="!h-12">
                    WhatsApp
                  </Button>
                )}
                <Button href="/contact" className="!h-12">
                  Start a project
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
