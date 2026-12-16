import { projects } from "@/content/projects";
import { ui } from "@/content/site";
import { Contact } from "./Contact";
import { Experience } from "./Experience";
import { Hero } from "./Hero";
import { Navbar } from "./Navbar";
import { ProjectBlock } from "./ProjectBlock";
import { Skills } from "./Skills";

export function Home() {
  return (
    <>
      <Navbar />
      <main className="shell" id="main-content" tabIndex={-1}>
        <Hero />
        <section className="work" id="projects" aria-labelledby="projects-heading">
          <h2 className="section-heading" id="projects-heading">{ui.projects}</h2>
          <div className="project-grid" id="work">
            {projects.map((project, index) => <ProjectBlock key={project.slug} project={project} wide={index === projects.length - 1 && index % 2 === 0} />)}
          </div>
        </section>
        <div className="profile-grid">
          <Experience />
          <Skills />
        </div>
      </main>
      <Contact />
    </>
  );
}
