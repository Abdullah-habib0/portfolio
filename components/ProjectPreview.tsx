import Image from "next/image";
import type { Project } from "@/content/projects";
import { assetPath } from "@/lib/asset-path";

type ProjectPreviewProps = { preview: Project["preview"]; eager?: boolean };

export function ProjectPreview({ preview, eager }: ProjectPreviewProps) {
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
