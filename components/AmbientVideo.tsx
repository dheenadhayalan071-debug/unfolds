"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Connection = { saveData?: boolean; effectiveType?: string };

/**
 * Cinematic background video with an always-present poster image.
 * The video only mounts on desktop, when motion is allowed and the
 * connection is not in data-saver / 2G mode — so mobile gets the still.
 */
export default function AmbientVideo({
  src,
  poster,
  alt = "",
  className = "",
  imageClassName = "",
  priority = false,
}: {
  src: string;
  poster: string;
  alt?: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
}) {
  const [allowed, setAllowed] = useState(false);
  const [ready, setReady] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const conn = (navigator as Navigator & { connection?: Connection }).connection;
    const decide = () => {
      const lowData = Boolean(conn?.saveData) || conn?.effectiveType === "slow-2g" || conn?.effectiveType === "2g";
      setAllowed(!reduce.matches && !lowData && window.matchMedia("(min-width: 768px)").matches);
    };
    decide();
    reduce.addEventListener?.("change", decide);
    return () => reduce.removeEventListener?.("change", decide);
  }, []);

  return (
    <>
      <Image
        src={poster}
        alt={alt}
        fill
        priority={priority}
        sizes="100vw"
        className={`object-cover ${imageClassName}`}
      />
      {allowed && (
        <video
          ref={ref}
          src={src}
          poster={poster}
          muted
          loop
          playsInline
          autoPlay
          preload="metadata"
          aria-hidden
          onCanPlay={() => {
            setReady(true);
            ref.current?.play().catch(() => setAllowed(false));
          }}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"} ${imageClassName}`}
        />
      )}
    </>
  );
}
