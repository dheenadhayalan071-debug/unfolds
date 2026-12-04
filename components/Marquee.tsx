"use client";

import { ReactNode } from "react";

/**
 * CSS marquee — no JS loop, no layout thrash. The duplicate track is
 * aria-hidden so screen readers hear the phrase once.
 */
export default function Marquee({
  children,
  speed = 26,
  reverse = false,
  className = "",
  pauseOnHover = true,
}: {
  children: ReactNode;
  speed?: number;
  reverse?: boolean;
  className?: string;
  pauseOnHover?: boolean;
}) {
  const track = (
    <span className="flex shrink-0 items-center gap-10 pr-10" aria-hidden>
      {children}
    </span>
  );
  return (
    <div className={`group relative flex overflow-hidden ${className}`}>
      <div
        className={`flex w-max ${pauseOnHover ? "group-hover:[animation-play-state:paused]" : ""}`}
        style={{
          animation: `marquee ${speed}s linear infinite${reverse ? " reverse" : ""}`,
        }}
      >
        {track}
        {track}
      </div>
    </div>
  );
}
