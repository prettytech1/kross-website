import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="grain relative flex min-h-[80svh] items-end bg-ink pb-20 pt-40">
      <div className="wrap relative z-10">
        <p className="t-eyebrow text-magenta">404</p>
        <h1 className="t-display text-mega mt-6">
          This page
          <br />
          took a different path.
        </h1>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/">Back to home</Button>
          <Button href="/contact" variant="ghost">
            Contact us
          </Button>
        </div>
      </div>
    </section>
  );
}
