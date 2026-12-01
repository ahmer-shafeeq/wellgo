"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useReveal } from "@/hooks/useReveal";
import { freightTypes } from "@/lib/company";

export function Freight() {
  const ref = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      id="freight"
      className="section-pad relative border-t border-border py-24 md:py-32"
    >
      <div className="mb-14 max-w-3xl md:mb-20">
        <p data-reveal className="eyebrow mb-5">
          Freight Types
        </p>
        <h2 data-reveal className="display-lg">
          Commodities we are equipped to move.
        </h2>
        <p
          data-reveal
          className="mt-6 max-w-2xl text-base leading-relaxed text-foreground-muted md:text-lg"
        >
          Immersive coverage of the freight profiles Wellgo regularly supports —
          without invented volumes or guarantees.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:gap-5">
        {freightTypes.map((item, index) => (
          <motion.article
            key={item.id}
            data-reveal
            className={`relative overflow-hidden ${
              index === 0 ? "sm:col-span-2 min-h-[52vh]" : "min-h-[42vh]"
            }`}
            whileHover={{ scale: 0.997 }}
            transition={{ duration: 0.35 }}
          >
            <div data-reveal-clip className="absolute inset-0">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/35 to-transparent" />
            </div>
            <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
              <h3 className="font-display text-2xl tracking-tight md:text-3xl">
                {item.title}
              </h3>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
