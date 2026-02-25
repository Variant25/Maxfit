"use client"

import { ScrollReveal } from "./scroll-reveal"
import { cn } from "@/lib/utils"

interface SectionHeadingProps {
  badge?: string
  title: string
  description?: string
  className?: string
  align?: "left" | "center"
}

export function SectionHeading({
  badge,
  title,
  description,
  className,
  align = "center",
}: SectionHeadingProps) {
  return (
    <div className={cn("flex flex-col gap-4", align === "center" && "items-center text-center", className)}>
      {badge && (
        <ScrollReveal>
          <span className="inline-block px-4 py-1.5 text-xs font-semibold tracking-widest uppercase text-primary bg-primary/10 rounded-full border border-primary/20">
            {badge}
          </span>
        </ScrollReveal>
      )}
      <ScrollReveal delay={100}>
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground text-balance">
          {title}
        </h2>
      </ScrollReveal>
      {description && (
        <ScrollReveal delay={200}>
          <p className="text-muted-foreground text-base md:text-lg max-w-2xl leading-relaxed">
            {description}
          </p>
        </ScrollReveal>
      )}
    </div>
  )
}
