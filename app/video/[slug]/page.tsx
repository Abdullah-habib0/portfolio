import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { VideoPlayer } from "@/components/VideoPlayer";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { assetPath } from "@/lib/asset-path";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.filter(project => project.video).map(({ slug }) => ({ slug }));
}

async function getVideo({ params }: Props) {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  if (!project?.video) notFound();
  return {
    project,
    video: project.video,
    url: new URL(`video/${slug}/`, site.url).href,
  };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { project, video, url } = await getVideo(props);
  const { title, summary: description, preview } = project;
  const image = new URL(preview.src.slice(1), site.url).href;
  return {
    title, description,
    alternates: { canonical: url },
    openGraph: {
      type: "video.other", title, description, url,
      images: [{ url: image, alt: preview.alt, width: preview.width, height: preview.height }],
      videos: [{ url: new URL(video.src.slice(1), site.url).href, type: "video/mp4" }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function Page(props: Props) {
  const { project, video, url } = await getVideo(props);
  return (
    <main id="main-content" className="shell video-page" tabIndex={-1}>
      <h1>{project.title}</h1>
      <VideoPlayer title={project.title} src={assetPath(video.src)} poster={assetPath(project.preview.src)}
        hasAudio={!!video.hasAudio} url={url} />
    </main>
  );
}
