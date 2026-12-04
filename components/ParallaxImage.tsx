"use client";

import Image, { ImageProps } from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

/**
 * Image that drifts against the scroll. The picture is over-scaled inside its
 * frame so the movement never exposes an edge.
 */
export default function ParallaxImage({
  strength = 48,
  wrapperClassName = "",
  ...props
}: ImageProps & { strength?: number; wrapperClassName?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [strength, -strength]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${wrapperClassName}`}>
      <motion.div style={{ y: reduce ? 0 : y }} className="absolute inset-[-12%]">
        <Image {...props} fill className={`object-cover ${props.className ?? ""}`} />
      </motion.div>
    </div>
  );
}
