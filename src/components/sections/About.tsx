"use client";

import Image from "next/image";
import { useReveal } from "@/hooks/useReveal";
import { company } from "@/lib/company";

export function About() {
  const ref = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      id="about"
      className="section-pad relative border-t border-border py-24 md:py-32"
    >
      <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <p data-reveal className="eyebrow mb-5">
            About Wellgo
          </p>
          <h2 data-reveal className="display-lg max-w-xl">
            Built for freight that has to get there.
          </h2>
          <div className="mt-8 space-y-5 text-base leading-relaxed text-foreground-muted md:text-lg">
            <p data-reveal>
              {company.legalName} is an interstate for-hire property carrier
              based in {company.locationLabel}. We move freight with a focus on
              dependable service, clear communication, and practical equipment
              choices.
            </p>
            <p data-reveal>
              From dry van and flatbed lanes to general freight — including paper
              products, plastic and glass, and agricultural commodities — we
              support shippers who need a steady transportation partner.
            </p>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div
            data-reveal-clip
            className="relative aspect-[4/5] overflow-hidden bg-background-elevated md:aspect-[5/6]"
          >
            <Image
              src="/images/about.jpg"
              alt="Semi-truck on the open highway"
              fill
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover"
            />
          </div>
          <p
            data-reveal
            className="mt-4 text-sm text-foreground-muted"
          >
            Headquartered at {company.address.line1}, {company.address.line2}.
          </p>
        </div>
      </div>
    </section>
  );
}
