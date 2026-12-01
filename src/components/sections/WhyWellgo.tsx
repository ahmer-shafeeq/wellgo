"use client";

import Image from "next/image";
import { useReveal } from "@/hooks/useReveal";
import { whyPoints } from "@/lib/company";

export function WhyWellgo() {
  const ref = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className="relative border-t border-border py-24 md:py-32"
    >
      <div className="section-pad grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p data-reveal className="eyebrow mb-5">
            Why Wellgo
          </p>
          <h2 data-reveal className="display-lg">
            A quieter kind of reliability.
          </h2>
          <p
            data-reveal
            className="mt-6 max-w-md text-base leading-relaxed text-foreground-muted md:text-lg"
          >
            No inflated fleet claims. No fabricated ratings. Just professional
            transportation rooted in how freight actually moves.
          </p>
          <div
            data-reveal-clip
            className="relative mt-10 hidden aspect-[4/5] overflow-hidden lg:block"
          >
            <Image
              src="/images/why.jpg"
              alt="Freight operations at a loading dock"
              fill
              sizes="40vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-7">
          <ul className="divide-y divide-border border-y border-border">
            {whyPoints.map((point) => (
              <li
                key={point.title}
                data-reveal
                className="grid gap-3 py-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-10"
              >
                <h3 className="font-display text-xl tracking-tight md:text-2xl">
                  {point.title}
                </h3>
                <p className="text-base leading-relaxed text-foreground-muted">
                  {point.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
