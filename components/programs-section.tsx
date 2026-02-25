"use client"

import { ScrollReveal } from "./scroll-reveal"
import { SectionHeading } from "./section-heading"
import { Button } from "@/components/ui/button"
import { ArrowRight, Flame, TrendingUp, UserCheck, Sparkles } from "lucide-react"

const programs = [
  {
    icon: Flame,
    title: "Weight Loss",
    description:
      "High-intensity fat-burning programs combining cardio, HIIT, and nutrition coaching to sculpt your ideal physique.",
    tag: "Most Popular",
  },
  {
    icon: TrendingUp,
    title: "Muscle Gain",
    description:
      "Progressive overload training with customized meal plans to build lean muscle mass and raw strength.",
    tag: "For Gains",
  },
  {
    icon: UserCheck,
    title: "Personal Training",
    description:
      "One-on-one sessions with certified coaches who tailor every rep, set, and recovery plan to your body.",
    tag: "Premium",
  },
  {
    icon: Sparkles,
    title: "Yoga & Zumba",
    description:
      "Mind-body balance sessions to improve flexibility, reduce stress, and keep your fitness journey fun.",
    tag: "Wellness",
  },
]

export function ProgramsSection() {
  return (
    <section id="programs" className="py-24 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <SectionHeading
          badge="Programs"
          title="Find Your Perfect Program"
          description="Whether you want to lose weight, build muscle, or find your zen, we have a program tailored for you."
        />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
          {programs.map((program, i) => (
            <ScrollReveal key={i} delay={i * 100} direction="up">
              <div className="glass-card glass-card-hover rounded-2xl p-6 md:p-8 transition-all duration-500 group cursor-default h-full relative overflow-hidden">
                {/* Subtle glow on hover */}
                <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-all duration-700" />

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-5">
                    <div className="icon-3d rounded-xl w-14 h-14 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                      <program.icon size={24} className="text-primary" />
                    </div>
                    <span className="px-3 py-1 text-xs font-medium tracking-wide text-primary bg-primary/10 rounded-full border border-primary/20">
                      {program.tag}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                    {program.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed text-sm mb-5">
                    {program.description}
                  </p>
                  <Button
                    variant="ghost"
                    className="text-primary hover:text-primary hover:bg-primary/10 p-0 h-auto font-semibold text-sm group/btn"
                    asChild
                  >
                    <a href="#pricing">
                      Learn More
                      <ArrowRight
                        size={16}
                        className="ml-1 group-hover/btn:translate-x-1 transition-transform"
                      />
                    </a>
                  </Button>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
