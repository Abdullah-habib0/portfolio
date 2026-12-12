import { site, ui } from "@/content/site";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading">
      <h2 className="section-heading" id="experience-heading">{ui.experience}</h2>
      <ol className="timeline" role="list">
        {site.experience.map(({ dates, org, role, summary }) => (
          <li key={org}>
            <p className="entry-date">{dates}</p>
            <h3>{org}</h3>
            <p className="entry-role">{role}</p>
            <p className="entry-summary">{summary}</p>
          </li>
        ))}
      </ol>
      <div className="education">
        <h3 className="small-heading">{ui.education}</h3>
        <p>{site.education.school}</p>
        <p className="muted">{site.education.degree} <span aria-hidden="true">/</span> {site.education.date}</p>
      </div>
    </section>
  );
}
