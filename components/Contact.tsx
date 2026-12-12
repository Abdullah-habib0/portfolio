import { site } from "@/content/site";

export function Contact() {
  return (
    <footer id="contact" className="bg-ink text-haze">
      <div className="container-page py-24 max-[900px]:py-16">
        <h2 className="t-section mb-6">Contact</h2>
        <p>The quickest way to reach me is email.</p>
        <a className="contact-email mt-4 inline-block max-w-full" href={`mailto:${site.email}`}>{site.email}</a>
        <div className="t-ui mt-8 flex flex-wrap gap-6">
          <a className="link" href={site.github}>GitHub</a>
          <a className="link" href={site.linkedin}>LinkedIn</a>
        </div>
        <p className="t-ui mt-16 text-mist">© 2026 Abdullah</p>
      </div>
    </footer>
  );
}
