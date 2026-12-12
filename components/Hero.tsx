import { site, ui } from "@/content/site";
import { assetPath } from "@/lib/asset-path";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <h1 id="hero-heading">{site.name}</h1>
      <p className="hero-role">{site.title}</p>
      <p className="hero-summary">{site.tagline}</p>
      <p className="hero-meta">
        <span>{site.currentRole}</span>
        <span className="hero-divider" aria-hidden="true">/</span>
        <span>{site.location}</span>
      </p>
      <div className="actions">
        <a className="button button-primary" href="#projects">{ui.hero.projects}</a>
        <a className="button" href={assetPath(site.resume)} download>{ui.hero.resume}</a>
        <a className="button button-plain" href={site.github}>{ui.nav.github}</a>
      </div>
    </section>
  );
}
