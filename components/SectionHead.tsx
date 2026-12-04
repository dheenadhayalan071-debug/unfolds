import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SplitText from "./SplitText";

/**
 * Shared editorial section header: index number, eyebrow, masked headline and
 * an optional link. Keeps every section on the same rhythm.
 */
export default function SectionHead({
  index,
  eyebrow,
  title,
  link,
  linkLabel = "VIEW ALL",
  align = "left",
  tone = "dark",
  className = "",
}: {
  index?: string;
  eyebrow: string;
  title: string;
  link?: string;
  linkLabel?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
}) {
  const muted = tone === "light" ? "text-bone/55" : "text-smoke/60";
  return (
    <div
      className={`flex flex-wrap items-end justify-between gap-6 ${align === "center" ? "flex-col items-center text-center" : ""} ${className}`}
    >
      <div>
        <div className={`flex items-center gap-3 ${align === "center" ? "justify-center" : ""}`}>
          {index && <span className={`text-[10px] tracking-[0.35em] ${muted}`}>{index}</span>}
          <span className={`h-px w-8 ${tone === "light" ? "bg-bone/30" : "bg-ink/25"}`} aria-hidden />
          <p className={`eyebrow ${tone === "light" ? "text-sand" : "text-oliveInk"}`}>{eyebrow}</p>
        </div>
        <SplitText
          text={title}
          as="h2"
          className={`display-xl mt-4 text-4xl leading-[0.95] md:text-6xl ${align === "center" ? "mx-auto" : ""}`}
        />
      </div>
      {link && (
        <Link
          href={link}
          className={`group inline-flex items-center gap-2 border-b-2 pb-1 text-[11px] font-bold uppercase tracking-[0.2em] transition hover:text-wine ${
            tone === "light" ? "border-bone/40 hover:border-wine" : "border-ink hover:border-wine"
          }`}
        >
          {linkLabel}
          <ArrowRight size={15} className="transition group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}
