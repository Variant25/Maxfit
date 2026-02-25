"use client"

import { ScrollReveal } from "./scroll-reveal"
import { SectionHeading } from "./section-heading"
import { Button } from "@/components/ui/button"
import { Check, ArrowRight, Crown } from "lucide-react"
import { cn } from "@/lib/utils"

const plans = [
  {
    name: "Monthly",
    price: 49,
    period: "/month",
    description: "Flexible access for those who like freedom.",
    features: [
      "Full gym access",
      "Locker room access",
      "2 group classes/week",
      "Basic fitness assessment",
      "Access to cardio & strength zones",
    ],
    popular: false,
  },
  {
    name: "Quarterly",
    price: 129,
    period: "/3 months",
    description: "Our most popular choice. Best value for committed members.",
    features: [
      "Everything in Monthly",
      "Unlimited group classes",
      "1 personal training session/month",
      "Nutrition consultation",
      "Body composition analysis",
      "Priority booking for classes",
    ],
    popular: true,
  },
  {
    name: "Annual",
    price: 449,
    period: "/year",
    description: "Maximum savings for the fully dedicated.",
    features: [
      "Everything in Quarterly",
      "4 personal training sessions/month",
      "Custom workout & meal plans",
      "Sauna & recovery access",
      "Guest passes (2/month)",
      "Exclusive member events",
      "Free merchandise kit",
    ],
    popular: false,
  },
]

export function PricingSection() {
  return (
    <section id="pricing" className="py-24 md:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 md:px-6">
        <SectionHeading
          badge="Pricing"
          title="Simple, Transparent Pricing"
          description="No hidden fees. No long-term contracts. Choose the plan that fits your fitness journey."
        />

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan, i) => (
            <ScrollReveal key={i} delay={i * 120} direction="up">
              <div
                className={cn(
                  "rounded-2xl p-6 md:p-8 transition-all duration-500 group cursor-default h-full flex flex-col relative overflow-hidden",
                  plan.popular
                    ? "bg-primary/[0.06] border-2 border-primary/30 shadow-[0_0_40px_rgba(204,255,0,0.08)]"
                    : "glass-card glass-card-hover"
                )}
              >
                {plan.popular && (
                  <div className="absolute top-0 right-0">
                    <div className="flex items-center gap-1.5 bg-primary text-primary-foreground px-4 py-1.5 rounded-bl-xl text-xs font-bold">
                      <Crown size={14} />
                      Most Popular
                    </div>
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-foreground mb-1">
                    {plan.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">{plan.description}</p>
                </div>

                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-4xl md:text-5xl font-bold text-foreground">
                    ${plan.price}
                  </span>
                  <span className="text-muted-foreground text-sm">{plan.period}</span>
                </div>

                <ul className="flex flex-col gap-3 mb-8 flex-1">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm">
                      <Check
                        size={16}
                        className={cn(
                          "mt-0.5 shrink-0",
                          plan.popular ? "text-primary" : "text-primary/70"
                        )}
                      />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  className={cn(
                    "w-full font-semibold h-12 transition-all duration-300 group/btn",
                    plan.popular
                      ? "bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_20px_rgba(204,255,0,0.15)] hover:shadow-[0_0_30px_rgba(204,255,0,0.3)]"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-border"
                  )}
                >
                  Get Started
                  <ArrowRight
                    size={16}
                    className="ml-2 group-hover/btn:translate-x-1 transition-transform"
                  />
                </Button>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
