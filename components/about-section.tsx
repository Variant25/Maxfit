"use client"

import { ScrollReveal } from "./scroll-reveal"
import { SectionHeading } from "./section-heading"
import { Icon3D } from "./icon-3d"
import { Award, HeartPulse, Users, Target } from "lucide-react"

const features = [
  {
    icon: Award,
    title: "15+ Years of Excellence",
    description:
      "Trusted by thousands since 2010. Our legacy speaks through the transformations of our members.",
  },
  {
    icon: HeartPulse,
    title: "Holistic Approach",
    description:
      "We blend fitness science with personalized care to deliver results that last a lifetime.",
  },
  {
    icon: Users,
    title: "50+ Certified Trainers",
    description:
      "Nationally certified professionals dedicated to guiding you every step of your journey.",
  },
  {
    icon: Target,
    title: "Goal-Oriented Training",
    description:
      "Custom programs designed around your body type, fitness level, and personal objectives.",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <SectionHeading
          badge="About Us"
          title="Where Passion Meets Performance"
          description="More than a gym, we are a community of driven individuals committed to excellence. Our state-of-the-art facility and expert team create the perfect environment for your transformation."
        />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, i) => (
            <ScrollReveal key={i} delay={i * 100} direction="up">
              <div className="glass-card glass-card-hover rounded-2xl p-5 sm:p-6 md:p-8 transition-all duration-500 group cursor-default h-full">
                <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-5">
                  <Icon3D icon={feature.icon} size="md" />
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed text-sm">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
