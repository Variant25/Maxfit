"use client"

import { ScrollReveal } from "./scroll-reveal"
import { SectionHeading } from "./section-heading"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "What are the gym timings?",
    answer:
      "We are open Monday to Saturday from 5:00 AM to 11:00 PM, and Sundays from 6:00 AM to 9:00 PM. Our prime hours are 6-9 AM and 5-8 PM.",
  },
  {
    question: "Do you offer a free trial?",
    answer:
      "Yes! We offer a complimentary 1-day trial pass for first-time visitors. Just bring a valid ID, and our team will give you a full tour and a sample workout session.",
  },
  {
    question: "How much does personal training cost?",
    answer:
      "Personal training starts at $30/session. We also offer discounted packages: 12 sessions for $320, or 24 sessions for $580. Each session is 60 minutes with a certified trainer.",
  },
  {
    question: "Are locker facilities available?",
    answer:
      "Absolutely. We provide secure lockers with combination locks, premium changing rooms, hot & cold showers, and complimentary towels for all members.",
  },
  {
    question: "Can I freeze my membership?",
    answer:
      "Yes, quarterly and annual members can freeze their membership for up to 30 days per year at no extra charge. Just notify us 3 days in advance.",
  },
]

export function FaqSection() {
  return (
    <section id="faq" className="py-24 md:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent pointer-events-none" />

      <div className="relative max-w-3xl mx-auto px-4 md:px-6">
        <SectionHeading
          badge="FAQ"
          title="Got Questions? We Have Answers."
          description="Everything you need to know before starting your fitness journey with us."
        />

        <div className="mt-12">
          <ScrollReveal direction="up">
            <Accordion type="single" collapsible className="flex flex-col gap-3">
              {faqs.map((faq, i) => (
                <AccordionItem
                  key={i}
                  value={`item-${i}`}
                  className="glass-card rounded-xl border-0 px-6 data-[state=open]:glow-border transition-all duration-300"
                >
                  <AccordionTrigger className="text-foreground hover:text-primary text-left font-semibold text-sm md:text-base py-5 hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-sm leading-relaxed pb-5">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
