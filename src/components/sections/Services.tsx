"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useReveal } from "@/hooks/useReveal";
import { services } from "@/lib/company";

export function Services() {
  const ref = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      id="services"
      className="relative border-t border-border py-24 md:py-32"
    >
      <div className="section-pad mb-14 md:mb-20">
        <p data-reveal className="eyebrow mb-5">
          Services
        </p>
        <h2 data-reveal className="display-lg max-w-3xl">
          Equipment and lanes shaped around the load.
        </h2>
      </div>

      <div className="flex flex-col">
        {services.map((service, index) => (
          <motion.article
            key={service.id}
            data-reveal
            className="group relative grid min-h-[70vh] border-t border-border lg:grid-cols-2"
            whileHover={{ backgroundColor: "rgba(20,20,20,0.55)" }}
            transition={{ duration: 0.35 }}
          >
            <div
              className={`relative min-h-[42vh] overflow-hidden lg:min-h-full ${
                index % 2 === 1 ? "lg:order-2" : ""
              }`}
            >
              <div data-reveal-clip className="absolute inset-0">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
            </div>
            <div
              className={`section-pad flex flex-col justify-center py-14 ${
                index % 2 === 1 ? "lg:order-1" : ""
              }`}
            >
              <span className="eyebrow mb-4">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="display-md max-w-md">{service.title}</h3>
              <p className="mt-5 max-w-md text-base leading-relaxed text-foreground-muted">
                {service.description}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
