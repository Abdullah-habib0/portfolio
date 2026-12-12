import Link from "next/link";
import type { Project } from "@/content/projects";
import { ui } from "@/content/site";
import { Metrics } from "./Metrics";
import { ProjectPreview } from "./ProjectPreview";
import { Tags } from "./Tags";

type ProjectBlockProps = { project: Project; wide?: boolean };

export function ProjectBlock({ project, wide }: ProjectBlockProps) {
  const heading = `${project.slug}-heading`;

  return (
    <article className={wide ? "project-card project-card-wide" : "project-card"} aria-labelledby={heading}>
      <ProjectPreview preview={project.preview} eager={!wide} />
      <div className="project-body">
        <p className="project-category">{project.category}</p>
        <h3 id={heading}>{project.title}</h3>
        <p className="project-summary">{project.summary}</p>
        {project.metrics && <Metrics metrics={project.metrics} />}
        <Tags items={project.stack} />
        <div className="actions project-actions">
          <a className="button button-primary project-action" href={project.action.href} aria-label={`${project.action.label} for ${project.title}`}>
            {project.action.label}
          </a>
          {project.repository && (
            <a className="button" href={project.repository} aria-label={`View ${project.title} on GitHub`}>{ui.nav.github}</a>
          )}
          <Link className="button button-plain" href={`/work/${project.slug}/`} aria-label={`${project.title} case study`}>
            {ui.caseStudy}
          </Link>
        </div>
      </div>
    </article>
  );
}
