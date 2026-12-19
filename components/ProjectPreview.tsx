import { VideoPreview } from "./VideoPreview";
import Image from "next/image";
import type { Project } from "@/content/projects";
import { assetPath } from "@/lib/asset-path";

type ProjectPreviewProps = { project: Project; eager?: boolean };

export function ProjectPreview({ project, eager }: ProjectPreviewProps) {
  const { preview, video, title, slug } = project;
  if (video) {
    return <VideoPreview video={video} title={title} poster={preview.src} slug={slug} />;
  }
  return (
    <figure className="project-preview">
      <div className="preview-image">
        <Image
          src={assetPath(preview.src)}
          alt={preview.alt}
          width={preview.width}
          height={preview.height}
          loading={eager ? "eager" : "lazy"}
        />
      </div>
      {preview.caption && <figcaption>{preview.caption}</figcaption>}
    </figure>
  );
}
