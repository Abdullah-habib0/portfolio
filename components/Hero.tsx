import { site, ui } from "@/content/site";
import { assetPath } from "@/lib/asset-path";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <h1 id="hero-heading">{site.name}</h1>
      <p className="hero-role">
        <span>{site.title}</span>
        <a className="hero-email" href={`mailto:${site.email}`}>{site.email}</a>
      </p>
      <p className="hero-summary">{site.tagline}</p>
      <div className="actions">
        <a className="button button-primary" href="#projects">{ui.hero.projects}</a>
        <a className="button" href={assetPath(site.resume)} target="_blank" rel="noopener">{ui.hero.viewResume}</a>
        <a className="button" href={assetPath(site.resume)} download>{ui.hero.resume}</a>
        <a className="button button-plain" href={site.github}>{ui.nav.github}</a>
      </div>
    </section>
  );
}
