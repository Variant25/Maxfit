"use client"

import { ScrollReveal } from "./scroll-reveal"
import { SectionHeading } from "./section-heading"
import {
  Dumbbell,
  Bike,
  Footprints,
  ShowerHead,
  Car,
  Wind,
} from "lucide-react"

const facilities = [
  {
    icon: Dumbbell,
    title: "Strength Zone",
    description: "Free weights, squat racks, benches & cable machines for serious lifters.",
  },
  {
    icon: Bike,
    title: "Cardio Deck",
    description: "Treadmills, ellipticals, rowing machines & stationary bikes with personal screens.",
  },
  {
    icon: Footprints,
    title: "Functional Area",
    description: "Battle ropes, kettlebells, TRX suspension & plyo boxes for dynamic training.",
  },
  {
    icon: ShowerHead,
    title: "Premium Lockers",
    description: "Spacious changing rooms with hot showers, lockers & grooming stations.",
  },
  {
    icon: Car,
    title: "Free Parking",
    description: "Dedicated parking zone for members with 24/7 security surveillance.",
  },
  {
    icon: Wind,
    title: "Climate Controlled",
    description: "Fully air-conditioned facility to keep you comfortable during intense sessions.",
  },
]

export function FacilitiesSection() {
  return (
    <section id="facilities" className="py-24 md:py-32 relative">
      {/* Subtle background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 md:px-6">
        <SectionHeading
          badge="Facilities"
          title="World-Class Equipment & Spaces"
          description="Train in an environment built for performance. Every corner of our facility is designed to push your limits."
        />

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {facilities.map((facility, i) => (
            <ScrollReveal key={i} delay={i * 80} direction="up">
              <div className="glass-card glass-card-hover rounded-2xl p-6 transition-all duration-500 group cursor-default h-full flex flex-col items-center text-center">
                <div className="icon-3d rounded-2xl w-16 h-16 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-500">
                  <facility.icon size={28} className="text-primary" />
                </div>
                <h3 className="text-base font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                  {facility.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {facility.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
