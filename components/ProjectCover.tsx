"use client";

import { useRef, useState } from "react";
import ParallaxImage from "./ParallaxImage";

export default function ProjectCover({
  cover,
  coverVideo,
  title,
  className,
  vertical = false,
  audio = false,
}: {
  cover: string;
  coverVideo?: string;
  title: string;
  className?: string;
  vertical?: boolean;
  audio?: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  if (coverVideo) {
    return (
      <div
        className={`relative overflow-hidden bg-ink ${vertical ? "flex items-center justify-center" : ""} ${className ?? ""}`}
      >
        <video
          ref={videoRef}
          src={coverVideo}
          poster={cover}
          autoPlay
          muted={muted}
          loop
          playsInline
          className={vertical ? "h-full w-auto object-contain" : "h-full w-full object-cover"}
        />
        {audio && (
          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            data-cursor={muted ? "Unmute" : "Mute"}
            aria-label={muted ? "Unmute video" : "Mute video"}
            className="absolute bottom-6 right-6 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-bone/30 text-bone/80 backdrop-blur-sm transition-colors duration-300 hover:border-bone hover:bg-bone hover:text-ink md:bottom-10 md:right-10"
          >
            {muted ? (
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="h-5 w-5"
              >
                <path d="M4 9.5v5h3.5L13 19V5L7.5 9.5H4Z" strokeLinejoin="round" />
                <path d="M17 9l4 6M21 9l-4 6" strokeLinecap="round" />
              </svg>
            ) : (
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="h-5 w-5"
              >
                <path d="M4 9.5v5h3.5L13 19V5L7.5 9.5H4Z" strokeLinejoin="round" />
                <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a9 9 0 0 1 0 12" strokeLinecap="round" />
              </svg>
            )}
          </button>
        )}
      </div>
    );
  }

  return (
    <ParallaxImage src={cover} alt={title} className={className} sizes="100vw" priority amount={10} />
  );
}
