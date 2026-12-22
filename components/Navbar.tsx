import Link from "next/link";
import { site, ui } from "@/content/site";
import { assetPath } from "@/lib/asset-path";

export function Navbar() {
  const { nav } = ui;

  return (
    <header className="site-header">
      <nav className="shell nav-bar" aria-label="Main navigation">
        <Link className="brand" href="/">{site.name}</Link>
        <div className="nav-links">
          <a href="#projects">{nav.projects}</a>
          <a href="#experience">{nav.experience}</a>
          <a href={site.github}>{nav.github}</a>
          <a href={site.linkedin}>{nav.linkedin}</a>
          <a className="button button-small" href={assetPath(site.resume)} target="_blank" rel="noopener">{nav.resume}</a>
        </div>
      </nav>
    </header>
  );
}
