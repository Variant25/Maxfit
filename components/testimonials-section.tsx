"use client"

import Image from "next/image"
import { ScrollReveal } from "./scroll-reveal"
import { SectionHeading } from "./section-heading"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Rahul Mehta",
    role: "Lost 25 kg in 8 months",
    image: "/images/member-1.jpg",
    rating: 5,
    review:
      "MAXFIT completely changed my life. The trainers are incredibly supportive, the community keeps you motivated, and the results speak for themselves. I went from 98kg to 73kg!",
  },
  {
    name: "Priya Sharma",
    role: "Fitness enthusiast for 3 years",
    image: "/images/member-2.jpg",
    rating: 5,
    review:
      "The best gym I have ever trained at. The equipment is top-notch, the vibe is electric, and the group classes are addicting. I look forward to every workout session.",
  },
  {
    name: "Vikram Singh",
    role: "Gained 12 kg lean muscle",
    image: "/images/member-3.jpg",
    rating: 5,
    review:
      "As someone who struggled to gain muscle, the personal training program here was a game-changer. My trainer tailored everything - workouts, diet, recovery. Incredible results.",
  },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <SectionHeading
          badge="Testimonials"
          title="Real Members. Real Results."
          description="Don't just take our word for it. Hear from the people who have transformed their lives with us."
        />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, i) => (
            <ScrollReveal key={i} delay={i * 120} direction="up">
              <div className="glass-card glass-card-hover rounded-2xl p-6 md:p-8 transition-all duration-500 group cursor-default h-full flex flex-col relative">
                <Quote
                  size={32}
                  className="text-primary/20 absolute top-6 right-6"
                />

                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, j) => (
                    <Star
                      key={j}
                      size={16}
                      className="text-primary fill-primary"
                    />
                  ))}
                </div>

                <p className="text-muted-foreground leading-relaxed text-sm mb-6 flex-1">
                  {`"${testimonial.review}"`}
                </p>

                <div className="flex items-center gap-4 pt-4 border-t border-border/50">
                  <Image
                    src={testimonial.image}
                    alt={`${testimonial.name} testimonial`}
                    width={48}
                    height={48}
                    className="rounded-full object-cover w-12 h-12 ring-2 ring-primary/20"
                  />
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {testimonial.name}
                    </p>
                    <p className="text-xs text-primary/80">{testimonial.role}</p>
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
