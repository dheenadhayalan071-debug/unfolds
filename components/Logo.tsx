const ASSETS = {
  lockup: { src: "/brand/unfolds-lockup.png", width: 420, height: 102, alt: "UNFOLDS" },
  full: { src: "/brand/unfolds-logo.png", width: 440, height: 506, alt: "UNFOLDS" },
  mark: { src: "/brand/unfolds-mark.png", width: 420, height: 461, alt: "UNFOLDS" },
} as const;

type Variant = keyof typeof ASSETS;

// Official UNFOLDS artwork (supplied by the brand): sun-spiral mark + wordmark.
// Served as pre-optimised transparent PNGs from /public/brand, so a plain <img>
// is used instead of the image optimiser (which would upscale a small logo).
// The tagline beneath the original artwork was intentionally excluded, per brand direction.
export default function Logo({
  variant = "lockup",
  className = "",
  priority = false,
}: {
  variant?: Variant;
  className?: string;
  priority?: boolean;
}) {
  const a = ASSETS[variant];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={a.src}
      alt={a.alt}
      width={a.width}
      height={a.height}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={`w-auto ${className}`}
    />
  );
}
