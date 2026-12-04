"use client";

import { useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";

/**
 * Pointer-driven 3D tilt with a soft specular sheen. Wraps cards and imagery so
 * the surface leans toward the cursor — depth without a renderer.
 *
 * Children can sit on their own Z planes with the `tilt-layer` class
 * (see app/globals.css) for genuine parallax inside the card.
 */
export default function Tilt({
  children,
  className = "",
  max = 7,
  glare = true,
  scale = 1,
}: {
  children: React.ReactNode;
  className?: string;
  /** maximum lean in degrees */
  max?: number;
  glare?: boolean;
  scale?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const sx = useSpring(mx, { stiffness: 150, damping: 20, mass: 0.4 });
  const sy = useSpring(my, { stiffness: 150, damping: 20, mass: 0.4 });

  const rotateY = useTransform(sx, [0, 1], [-max, max]);
  const rotateX = useTransform(sy, [0, 1], [max, -max]);
  const sheenX = useTransform(sx, [0, 1], ["0%", "100%"]);
  const sheenY = useTransform(sy, [0, 1], ["0%", "100%"]);
  const sheen = useMotionTemplate`radial-gradient(320px circle at ${sheenX} ${sheenY}, rgba(255,255,255,.18), transparent 60%)`;
  const [hover, setHover] = useState(false);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType === "touch") return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width);
    my.set((e.clientY - rect.top) / rect.height);
  };

  const reset = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <div
      ref={ref}
      className={`[perspective:1100px] ${className}`}
      onPointerMove={onMove}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => {
        setHover(false);
        reset();
      }}
    >
      <motion.div
        className="relative h-full w-full [transform-style:preserve-3d]"
        style={{ rotateX, rotateY, scale: scale === 1 ? undefined : scale }}
        transition={{ duration: 0.3 }}
      >
        {children}
        {glare && (
          <motion.span
            aria-hidden
            className="pointer-events-none absolute inset-0 z-20"
            style={{ backgroundImage: sheen }}
            animate={{ opacity: hover ? 1 : 0 }}
            transition={{ duration: 0.3 }}
          />
        )}
      </motion.div>
    </div>
  );
}
