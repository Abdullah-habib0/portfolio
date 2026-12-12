import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/CaseStudy";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  if (!project) notFound();

  const title = `${project.title} | ${site.name}`;
  const url = new URL(`work/${slug}/`, site.url).href;
  const image = new URL(project.preview.src.slice(1), site.url).href;
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      title,
      description: project.summary,
      url,
      images: [{ url: image, width: project.preview.width, height: project.preview.height, alt: project.preview.alt }],
    },
    twitter: { card: "summary_large_image", title, description: project.summary, images: [image] },
  };
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const index = projects.findIndex(item => item.slug === slug);
  const project = projects[index];
  if (!project) notFound();
  return <CaseStudy project={project} next={projects[(index + 1) % projects.length]} />;
}
