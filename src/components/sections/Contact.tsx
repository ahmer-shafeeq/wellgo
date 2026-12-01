"use client";

import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";
import { company } from "@/lib/company";
import { QuoteButton } from "@/components/ui/QuoteButton";

export function Contact() {
  const ref = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      id="contact"
      className="relative border-t border-border py-24 md:py-32"
    >
      <div className="section-pad grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <p data-reveal className="eyebrow mb-5">
            Contact
          </p>
          <h2 data-reveal className="display-lg">
            Request a quote. Start a conversation.
          </h2>
          <p
            data-reveal
            className="mt-6 max-w-lg text-base leading-relaxed text-foreground-muted md:text-lg"
          >
            Reach Wellgo Transport directly by email or phone. Share your origin,
            destination, and freight details and we will follow up.
          </p>
          <div data-reveal className="mt-8">
            <QuoteButton label="Email for a Quote" />
          </div>
        </div>

        <div className="lg:col-span-6">
          <div
            data-reveal-clip
            className="relative mb-8 aspect-[16/10] overflow-hidden bg-background-elevated"
          >
            <Image
              src="/images/contact.jpg"
              alt="City skyline representing Montreal operations"
              fill
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover"
            />
          </div>

          <ul className="space-y-6">
            <li data-reveal className="flex gap-4">
              <MapPin className="mt-1 size-5 shrink-0 text-accent" aria-hidden />
              <div>
                <p className="text-sm uppercase tracking-[0.18em] text-foreground-muted">
                  Address
                </p>
                <p className="mt-2 text-base leading-relaxed">
                  {company.address.line1}
                  <br />
                  {company.address.line2}
                  <br />
                  {company.address.country}
                </p>
              </div>
            </li>
            <li data-reveal className="flex gap-4">
              <Phone className="mt-1 size-5 shrink-0 text-accent" aria-hidden />
              <div>
                <p className="text-sm uppercase tracking-[0.18em] text-foreground-muted">
                  Phone
                </p>
                <a
                  href={company.phoneHref}
                  className="mt-2 inline-block text-base transition-colors hover:text-accent"
                >
                  {company.phone}
                </a>
              </div>
            </li>
            <li data-reveal className="flex gap-4">
              <Mail className="mt-1 size-5 shrink-0 text-accent" aria-hidden />
              <div>
                <p className="text-sm uppercase tracking-[0.18em] text-foreground-muted">
                  Email
                </p>
                <a
                  href={company.emailHref}
                  className="mt-2 inline-block text-base transition-colors hover:text-accent"
                >
                  {company.email}
                </a>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
