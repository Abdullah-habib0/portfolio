import Link from "next/link";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { Contact } from "./Contact";
import { FactList } from "./FactList";
import { ProjectBlock } from "./ProjectBlock";
import { Section } from "./Section";

export function Home() {
  return (
    <>
      <nav aria-label="Main" className="container-page flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-6">
        <Link href="/" className="t-ui font-bold">{site.name}</Link>
        <div className="t-ui flex flex-wrap items-center gap-x-6 gap-y-3">
          <a className="link" href="#work">Work</a>
          <a className="link" href="#about">About</a>
          <a className="link" href="#experience">Experience</a>
          <a className="link" href="#contact">Contact</a>
          <a className="button" href={`mailto:${site.email}`}>Email me</a>
        </div>
      </nav>
      <main id="main-content" tabIndex={-1}>
        <header className="container-page pt-24 max-[900px]:pt-16">
          <h1 className="t-name hero-name">{site.name}</h1>
          <div className="editorial-grid mt-12 gap-y-8">
            <p className="col-span-6 max-w-[20em] text-[32px] leading-tight max-[900px]:col-span-1">{site.tagline}</p>
            <div className="col-span-5 col-start-8 max-[900px]:col-span-1 max-[900px]:col-start-1">
              <FactList facts={site.facts} />
            </div>
          </div>
        </header>
        <Section title="Work" id="work">
          <div className="space-y-24">
            {projects.map((project) => <ProjectBlock key={project.slug} project={project} />)}
          </div>
        </Section>
        <Section title="About" id="about">
          <div className="mb-8 max-w-[62ch] space-y-5">
            {site.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <FactList facts={site.aboutFacts} />
        </Section>
        <Section title="Experience" id="experience">
          <div className="space-y-12">
            {site.experience.map(({ dates, org, role, summary }) => (
              <article key={org} className="grid grid-cols-[220px_minmax(0,1fr)] gap-x-6 gap-y-2 max-[900px]:grid-cols-1">
                <p className="t-ui text-slate tabular-nums">{dates}</p>
                <div>
                  <h3 className="t-sub">{org}</h3>
                  <p className="text-lg">{role}</p>
                  <p className="mt-2 max-w-[62ch] text-lg">{summary}</p>
                </div>
              </article>
            ))}
          </div>
        </Section>
        <Section title="Stack" id="stack">
          <div className="grid grid-cols-2 gap-10 max-[900px]:grid-cols-1">
            {site.stack.map(({ group, items }) => (
              <div key={group}>
                <h3 className="t-ui mb-2 font-bold">{group}</h3>
                <ul className="text-lg" role="list">
                  {items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </Section>
      </main>
      <Contact />
    </>
  );
}
