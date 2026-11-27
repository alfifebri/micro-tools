import { BookOpenIcon } from "@/components/icons";
import type { ToolGuide } from "@/lib/tool-guides";

export function ToolGuideSection({ guide }: { guide: ToolGuide }) {
  return (
    <section
      aria-labelledby="tool-guide-title"
      className="mt-14 border-t border-border pt-10 sm:mt-16 sm:pt-12"
    >
      <div className="max-w-3xl">
        <p className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-brand">
          <BookOpenIcon className="h-3.5 w-3.5" />
          Guide
        </p>
        <h2
          id="tool-guide-title"
          className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl"
        >
          {guide.title}
        </h2>
        {guide.intro.map((paragraph) => (
          <p
            key={paragraph}
            className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base"
          >
            {paragraph}
          </p>
        ))}
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <div className="rounded-xl border border-border bg-card p-5 sm:p-6">
          <h3 className="text-sm font-semibold tracking-tight sm:text-base">
            How to Use It
          </h3>
          <ol className="mt-4 space-y-4">
            {guide.steps.map((step, index) => (
              <li key={step} className="flex gap-3">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-border bg-muted/60 font-mono text-[10px] text-muted-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="pt-0.5 text-sm leading-relaxed text-muted-foreground">
                  {step}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <aside className="rounded-xl border border-dashed border-border bg-muted/20 p-5 sm:p-6">
          <p className="font-mono text-[10px] uppercase tracking-wider text-brand">
            {guide.note.title}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            {guide.note.body}
          </p>
        </aside>
      </div>
    </section>
  );
}
