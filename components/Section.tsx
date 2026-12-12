import type { ReactNode } from "react";

type SectionProps = { title: string; id: string; children: ReactNode };

export function Section({ title, id, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="container-page editorial-grid gap-y-8 py-32 max-[900px]:py-20">
      <h2 id={`${id}-heading`} className="t-section col-span-3 max-[900px]:col-span-1">{title}</h2>
      <div className="section-content">{children}</div>
    </section>
  );
}
