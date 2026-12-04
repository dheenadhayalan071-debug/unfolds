"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ElementType } from "react";

/**
 * Masked word-by-word reveal. Lines are separated with "\n" in the source
 * string, which keeps the control over line breaks explicit rather than
 * leaving it to the browser.
 */
export default function SplitText({
  text,
  as: Tag = "span",
  className = "",
  delay = 0,
  stagger = 0.05,
  once = true,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  stagger?: number;
  once?: boolean;
}) {
  const reduce = useReducedMotion();
  const lines = text.split("\n");

  if (reduce) {
    return (
      <Tag className={className}>
        {lines.map((line, i) => (
          <span key={i} className="block">
            {line}
          </span>
        ))}
      </Tag>
    );
  }

  return (
    <Tag className={className} aria-label={text}>
      {lines.map((line, li) => (
        <span key={li} className="block overflow-hidden pb-[0.08em]" aria-hidden>
          {line.split(" ").map((word, wi) => (
            <span key={wi} className="inline-block overflow-hidden align-bottom">
              <motion.span
                className="inline-block will-change-transform"
                initial={{ y: "110%", rotate: 3 }}
                whileInView={{ y: "0%", rotate: 0 }}
                viewport={{ once, margin: "-12% 0px" }}
                transition={{
                  duration: 0.85,
                  delay: delay + (li * 3 + wi) * stagger,
                  ease: [0.19, 1, 0.22, 1],
                }}
              >
                {word}
                {wi < line.split(" ").length - 1 ? "\u00A0" : ""}
              </motion.span>
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}
