/**
 * Shared smooth-scroll handle + scroll locking.
 * Lenis is optional: if it never mounts (reduced motion, touch), every helper
 * still works against the native document.
 */

type LenisLike = {
  stop: () => void;
  start: () => void;
  scrollTo: (target: number | string | HTMLElement, opts?: Record<string, unknown>) => void;
  raf: (time: number) => void;
  destroy: () => void;
};

let lenis: LenisLike | null = null;
let locks = 0;

export function registerLenis(instance: LenisLike | null) {
  lenis = instance;
}

export function getLenis() {
  return lenis;
}

/** Reference-counted lock so a drawer closing can't unlock an open modal. */
export function lockScroll() {
  locks += 1;
  if (locks === 1) {
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
  }
}

export function unlockScroll() {
  locks = Math.max(0, locks - 1);
  if (locks === 0) {
    lenis?.start();
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
  }
}

export function scrollToTarget(target: number | string | HTMLElement, offset = -72) {
  if (lenis) {
    lenis.scrollTo(target, { offset, duration: 1.2 });
    return;
  }
  if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: "smooth" });
    return;
  }
  const el = typeof target === "string" ? document.querySelector<HTMLElement>(target) : target;
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top, behavior: "smooth" });
  }
}
