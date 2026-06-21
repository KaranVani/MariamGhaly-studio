"use client";

import ParallaxImage from "./ParallaxImage";

export default function ProjectCover({
  cover,
  coverVideo,
  title,
  className,
}: {
  cover: string;
  coverVideo?: string;
  title: string;
  className?: string;
}) {
  if (coverVideo) {
    return (
      <div className={`relative overflow-hidden bg-bone-dark ${className ?? ""}`}>
        <video
          src={coverVideo}
          poster={cover}
          autoPlay
          muted
          loop
          playsInline
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <ParallaxImage src={cover} alt={title} className={className} sizes="100vw" priority amount={10} />
  );
}
