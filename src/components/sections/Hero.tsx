"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown } from "lucide-react";
import { QuoteButton } from "@/components/ui/QuoteButton";

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const rootRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const mediaRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const video = videoRef.current;

    if (reduce) {
      if (video) {
        video.pause();
        video.removeAttribute("autoplay");
      }
      gsap.set(root.querySelectorAll("[data-hero]"), { opacity: 1, y: 0 });
      return;
    }

    if (video) {
      const play = () => {
        void video.play().catch(() => {
          /* autoplay may be blocked; poster remains */
        });
      };
      play();
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(
        "[data-hero='eyebrow']",
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.9 },
      )
        .fromTo(
          "[data-hero='line']",
          { opacity: 0, y: 48 },
          { opacity: 1, y: 0, duration: 1.05, stagger: 0.12 },
          "-=0.55",
        )
        .fromTo(
          "[data-hero='copy']",
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.85 },
          "-=0.55",
        )
        .fromTo(
          "[data-hero='cta']",
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.75 },
          "-=0.45",
        )
        .fromTo(
          "[data-hero='scroll']",
          { opacity: 0 },
          { opacity: 1, duration: 0.7 },
          "-=0.3",
        );

      if (mediaRef.current) {
        gsap.to(mediaRef.current, {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="top"
      className="relative flex min-h-[100svh] items-end overflow-hidden"
      aria-label="Hero"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div ref={mediaRef} className="absolute inset-x-0 -top-[8%] h-[116%] w-full">
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            poster="/images/hero-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden
          >
            <source src="/video/hero.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="absolute inset-0 bg-scrim" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/35 to-background/20" />
      </div>

      <div className="section-pad relative z-10 w-full pb-16 pt-32 md:pb-20 md:pt-40">
        <p
          data-hero="eyebrow"
          className="eyebrow mb-6 opacity-0"
        >
          Wellgo Transport Inc. · Montreal
        </p>
        <h1 className="display-xl max-w-5xl text-foreground">
          <span data-hero="line" className="block opacity-0">
            Freight Moves.
          </span>
          <span data-hero="line" className="block opacity-0">
            Business Moves.
          </span>
        </h1>
        <p
          data-hero="copy"
          className="mt-6 max-w-xl text-base leading-relaxed text-foreground-muted md:text-lg opacity-0"
        >
          Reliable freight transportation from Saint-Laurent, Montreal — dry van,
          flatbed, and general freight for shippers who value clarity and care.
        </p>
        <div data-hero="cta" className="mt-8 flex flex-wrap gap-4 opacity-0">
          <QuoteButton />
          <a
            href="#about"
            className="inline-flex items-center px-2 py-3 text-sm font-semibold text-foreground-muted transition-colors hover:text-foreground"
          >
            Explore Wellgo
          </a>
        </div>
      </div>

      <a
        data-hero="scroll"
        href="#about"
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[0.65rem] uppercase tracking-[0.25em] text-foreground-muted opacity-0"
      >
        Scroll
        <ChevronDown className="size-4 animate-bounce" aria-hidden />
      </a>
    </section>
  );
}
