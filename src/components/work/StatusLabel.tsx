import type { ProjectStatus } from "@/content/projects";
import { DevNote } from "@/components/ui/DevNote";

const text: Record<Exclude<ProjectStatus, "to-confirm">, string> = {
  live: "Live website",
  client: "Client project",
  concept: "Concept project",
};

/** Public label distinguishing live client work from concept work. */
export function StatusLabel({ status, tone = "dark" }: { status: ProjectStatus; tone?: "dark" | "light" }) {
  if (status === "to-confirm") return <DevNote>client or concept?</DevNote>;
  const base = "t-eyebrow inline-flex items-center gap-1.5 whitespace-nowrap border px-2 py-1";
  const cls =
    status === "concept"
      ? tone === "dark"
        ? "border-dashed border-lavender/50 text-lavender"
        : "border-dashed border-violet-2/50 text-violet-2"
      : tone === "dark"
        ? "border-white/20 text-white/80"
        : "border-ink/20 text-ink/80";
  return (
    <span className={`${base} ${cls}`}>
      {status === "live" && <span aria-hidden className="size-1.5 rounded-full bg-emerald-400" />}
      {text[status]}
    </span>
  );
}
