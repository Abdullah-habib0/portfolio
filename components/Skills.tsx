import { site, ui } from "@/content/site";
import { Tags } from "./Tags";

export function Skills() {
  return (
    <section aria-labelledby="skills-heading">
      <h2 className="section-heading" id="skills-heading">{ui.skills}</h2>
      <div className="skill-groups">
        {site.skills.map(({ group, items }) => (
          <div key={group}>
            <h3 className="small-heading">{group}</h3>
            <Tags items={items} />
          </div>
        ))}
      </div>
    </section>
  );
}
