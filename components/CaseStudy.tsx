import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/content/projects";
import { Contact } from "./Contact";
import { DiagramFrame } from "./DiagramFrame";
import { FactList } from "./FactList";
import { Metrics } from "./Metrics";

type CaseStudyProps = { project: Project; next?: Project };

export function CaseStudy({ project, next }: CaseStudyProps) {
  return (
    <>
      <main id="main-content" tabIndex={-1} className="container-page space-y-12 pb-24 pt-8">
        <header className="space-y-8">
          <Link href="/#work" className="t-ui link inline-block">All work</Link>
          <h1 className="t-name case-title">{project.title}</h1>
          <p className="max-w-[40em] text-[26px] leading-snug">{project.summary}</p>
          <FactList facts={[
            { label: "Year", value: project.year },
            { label: "Context", value: project.context },
            { label: "Stack", value: project.stack.join(", ") },
          ]} />
        </header>
        <DiagramFrame diagram={project.diagram} />
        {project.metrics?.length ? <Metrics metrics={project.metrics} /> : null}
        {project.sections.map(({ heading, body, facts }) => (
          <section className="max-w-[62ch] space-y-3" key={heading}>
            <h2 className="t-sub">{heading}</h2>
            {body && <p>{body}</p>}
            {facts?.length ? <ul className="list-disc space-y-2 pl-6">{facts.map((fact) => <li key={fact}>{fact}</li>)}</ul> : null}
          </section>
        ))}
        {project.figures?.map(({ src, alt, caption, width, height }) => (
          <figure className="space-y-3" key={src}>
            <Image src={`${process.env.PORTFOLIO_BASE_PATH ?? ""}${src}`} alt={alt} width={width} height={height} className="h-auto max-w-full" />
            <figcaption className="t-ui text-slate">{caption}</figcaption>
          </figure>
        ))}
        {project.links?.length ? (
          <div className="t-ui flex flex-wrap gap-6">
            {project.links.map(({ href, label }) => <a className="link" key={href} href={href}>{label}</a>)}
          </div>
        ) : null}
        {next && <Link className="t-ui link inline-block" href={`/work/${next.slug}/`}>Next project: {next.title}</Link>}
      </main>
      <Contact />
    </>
  );
}
