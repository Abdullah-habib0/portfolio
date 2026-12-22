import { site, ui } from "@/content/site";
import { assetPath } from "@/lib/asset-path";

export function Contact() {
  return (
    <footer className="site-footer" id="contact">
      <div className="shell contact-row">
        <h2 className="small-heading">{ui.contact}</h2>
        <div className="contact-links">
          <a href={`mailto:${site.email}`}>{ui.email}</a>
          <a href={site.github}>{ui.nav.github}</a>
          <a href={site.linkedin}>{ui.nav.linkedin}</a>
          <a href={assetPath(site.resume)} target="_blank" rel="noopener">{ui.nav.resume}</a>
        </div>
      </div>
    </footer>
  );
}
