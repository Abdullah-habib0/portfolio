import Link from "next/link";
import type { Project } from "@/content/projects";
import { ui } from "@/content/site";
import { Contact } from "./Contact";
import { Metrics } from "./Metrics";
import { ProjectPreview } from "./ProjectPreview";
import { Tags } from "./Tags";

type CaseStudyProps = { project: Project; next?: Project };

export function CaseStudy({ project, next }: CaseStudyProps) {
  return (
    <>
      <main className="shell case-study" id="main-content" tabIndex={-1}>
        <Link className="button" href="/#projects">{ui.allProjects}</Link>
        <header>
          <p className="project-category">{project.category}</p>
          <h1>{project.title}</h1>
          <p className="hero-summary">{project.summary}</p>
          <Tags items={project.stack} />
          <div className="actions">
            <a className="button button-primary" href={project.action.href}>{project.action.label}</a>
            {project.repository && <a className="button" href={project.repository}>{ui.nav.github}</a>}
          </div>
        </header>
        <ProjectPreview preview={project.preview} eager />
        {project.metrics && <Metrics metrics={project.metrics} />}
        <div className="case-sections">
          {project.sections.map(({ heading, body }) => (
            <section key={heading}>
              <h2>{heading}</h2>
              <p>{body}</p>
            </section>
          ))}
        </div>
        {next && <Link className="button" href={`/work/${next.slug}/`}>{ui.nextProject}: {next.title}</Link>}
      </main>
      <Contact />
    </>
  );
}
