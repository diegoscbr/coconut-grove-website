"use client";

import { useRef, useState } from "react";

/**
 * Looping background video with a pause button (WCAG 2.2.2). Visitors who ask
 * for reduced motion get the poster image instead (globals.css).
 */
export function HeroVideo({ src, poster }: { src: string; poster?: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);

  const toggle = () => {
    if (!video.current) return;
    if (paused) void video.current.play();
    else video.current.pause();
    setPaused(!paused);
  };

  return (
    <>
      {poster ? (
        <div className="hero-still" style={{ backgroundImage: `url(${poster})` }} />
      ) : null}
      <video
        ref={video}
        className="hero-video"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster={poster}
        aria-hidden="true"
      >
        <source src={src} type="video/mp4" />
      </video>
      <button type="button" className="hero-motion" onClick={toggle}>
        {paused ? "Play video" : "Pause video"}
      </button>
    </>
  );
}
