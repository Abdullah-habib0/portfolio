"use client";

import { useEffect, useRef, useState } from "react";
import { ui } from "@/content/site";

type Props = { src: string; poster: string; title: string; hasAudio: boolean; url: string };

export function VideoPlayer({ src, poster, title, hasAudio, url }: Props) {
  const player = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(false);
  const [copy, setCopy] = useState<"ready" | "done" | "manual">("ready");

  useEffect(() => {
    const video = player.current;
    if (!video) return;
    // A shared link may open without a user gesture. Try muted playback if needed.
    video.play().catch(error => {
      if (error.name !== "NotAllowedError") return;
      video.muted = true;
      video.play().catch(() => { /* Native play controls remain available. */ });
    });
  }, []);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopy("done");
      setTimeout(() => setCopy("ready"), 2200);
    } catch {
      setCopy("manual");
    }
  }

  return (
    <>
      <video
        ref={player}
        aria-label={title}
        src={src}
        poster={poster}
        controls
        playsInline
        onVolumeChange={event => setMuted(event.currentTarget.muted)}
      />
      <div className="actions">
        {hasAudio && muted && (
          <button className="button button-primary" onClick={() => {
            if (player.current) player.current.muted = false;
          }}>{ui.sound}</button>
        )}
        <button className="button" aria-live="polite" onClick={copyLink}>
          {copy === "done" ? ui.copied : ui.copyLink}
        </button>
        {copy === "manual" && <input aria-label={ui.copyLink} readOnly value={url} onFocus={e => e.target.select()} />}
      </div>
    </>
  );
}
