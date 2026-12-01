"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type RevealOptions = {
  y?: number;
  duration?: number;
  stagger?: number;
  start?: string;
};

export function useReveal<T extends HTMLElement>(
  options: RevealOptions = {},
) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = el.querySelectorAll("[data-reveal]");

    if (reduce) {
      gsap.set([el, ...targets], { clearProps: "all", opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      if (targets.length) {
        gsap.fromTo(
          targets,
          { opacity: 0, y: options.y ?? 36 },
          {
            opacity: 1,
            y: 0,
            duration: options.duration ?? 1,
            stagger: options.stagger ?? 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: options.start ?? "top 78%",
              once: true,
            },
          },
        );
      }

      const clips = el.querySelectorAll("[data-reveal-clip]");
      if (clips.length) {
        gsap.fromTo(
          clips,
          { clipPath: "inset(12% 12% 12% 12%)", scale: 1.08 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            scale: 1,
            duration: 1.35,
            ease: "power3.out",
            stagger: 0.12,
            scrollTrigger: {
              trigger: el,
              start: options.start ?? "top 78%",
              once: true,
            },
          },
        );
      }
    }, el);

    return () => ctx.revert();
  }, [options.duration, options.stagger, options.start, options.y]);

  return ref;
}
