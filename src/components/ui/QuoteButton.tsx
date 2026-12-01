"use client";

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { company } from "@/lib/company";

type QuoteButtonProps = {
  label?: string;
  variant?: "solid" | "ghost" | "outline";
  className?: string;
};

export function QuoteButton({
  label = "Request a Quote",
  variant = "solid",
  className = "",
}: QuoteButtonProps) {
  const base =
    "inline-flex items-center gap-2 rounded-none px-5 py-3 text-sm font-semibold tracking-wide transition-colors focus-visible:outline-offset-4";

  const variants = {
    solid: "bg-accent text-background hover:bg-[#ff6a12]",
    ghost:
      "bg-transparent text-foreground hover:text-accent border border-transparent",
    outline:
      "border border-foreground/25 text-foreground hover:border-accent hover:text-accent",
  } as const;

  return (
    <motion.a
      href={company.quoteHref}
      className={`${base} ${variants[variant]} ${className}`}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.985 }}
      transition={{ type: "spring", stiffness: 420, damping: 28 }}
    >
      <span>{label}</span>
      <ArrowUpRight className="size-4" aria-hidden />
    </motion.a>
  );
}
