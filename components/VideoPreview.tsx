"use client";

import type { Project } from "@/content/projects";
import { ui } from "@/content/site";
import { assetPath } from "@/lib/asset-path";

type Props = Pick<Project, "title" | "slug"> & {
  poster: string;
  video: NonNullable<Project["video"]>;
};

export function VideoPreview({ video, title, poster, slug }: Props) {
  return (
    <a
      className="project-preview video-preview"
      href={assetPath(`/video/${slug}/`)}
      target="_blank"
      rel="noopener"
      aria-label={`${ui.watch} for ${title}, ${video.duration} (${ui.newTab})`}
    >
      <video
        src={assetPath(video.src)}
        poster={assetPath(poster)}
        muted
        playsInline
        preload="none"
        aria-hidden="true"
        onPointerEnter={({ pointerType, currentTarget }) => {
          if (pointerType === "mouse" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            currentTarget.play().catch(() => {});
          }
        }}
        onPointerLeave={({ currentTarget }) => currentTarget.pause()}
      />
      <span className="video-label">
        <svg width="13" height="14" viewBox="0 0 13 14" aria-hidden="true">
          <path fill="currentColor" d="M2 1v12l10-6z" />
        </svg>
        {ui.watch} <span>{video.duration}</span>
      </span>
    </a>
  );
}
