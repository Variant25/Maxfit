"use client"

import { ScrollReveal } from "./scroll-reveal"
import { Button } from "@/components/ui/button"
import { ArrowRight, Zap } from "lucide-react"

export function CtaSection() {
  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/[0.04] rounded-full blur-[120px]" />
        <div className="absolute top-0 left-0 w-[300px] h-[300px] bg-primary/[0.03] rounded-full blur-[80px]" />
        <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-primary/[0.03] rounded-full blur-[80px]" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <ScrollReveal>
          <div className="icon-3d w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-8 animate-pulse-glow">
            <Zap size={28} className="text-primary" />
          </div>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold tracking-tight text-foreground mb-6 text-balance">
            Start Your Fitness Journey{" "}
            <span className="text-primary glow-lime">Today</span>
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Your future self will thank you. Join 5,000+ members who chose to
            invest in their health. Your first session is on us.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={300}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold text-base px-10 h-14 shadow-[0_0_40px_rgba(204,255,0,0.2)] hover:shadow-[0_0_60px_rgba(204,255,0,0.35)] transition-all duration-300 group"
              asChild
            >
              <a href="#pricing">
                Claim Your Free Trial
                <ArrowRight
                  size={18}
                  className="ml-2 group-hover:translate-x-1 transition-transform"
                />
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-border/50 text-foreground hover:bg-secondary hover:text-foreground font-semibold text-base px-8 h-14"
              asChild
            >
              <a href="tel:+919876543210">Call Us Now</a>
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
