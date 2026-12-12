import Link from "next/link";
import type { Project } from "@/content/projects";
import { DiagramFrame } from "./DiagramFrame";
import { Metrics } from "./Metrics";

type ProjectBlockProps = { project: Project };

export function ProjectBlock({ project }: ProjectBlockProps) {
  return (
    <article aria-labelledby={`${project.slug}-heading`} className="space-y-6">
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
          <h3 id={`${project.slug}-heading`} className="t-project">{project.title}</h3>
          <p className="t-ui text-slate">{project.year}</p>
        </div>
        <p className="mt-3 max-w-[56ch] text-[22px]">{project.summary}</p>
      </div>
      <DiagramFrame diagram={project.diagram} />
      {project.metrics?.length ? <Metrics metrics={project.metrics} /> : null}
      <p className="text-[17px]">{project.stack.join(", ")}</p>
      <Link className="link t-ui inline-block" href={`/work/${project.slug}/`} aria-label={`Read the case study for ${project.title}`}>Read the case study</Link>
    </article>
  );
}
