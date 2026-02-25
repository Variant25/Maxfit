"use client"

import { ScrollReveal } from "./scroll-reveal"
import { SectionHeading } from "./section-heading"
import { Icon3D } from "./icon-3d"
import { MapPin, Phone, Clock, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

const contactInfo = [
  {
    icon: MapPin,
    title: "Visit Us",
    lines: ["123 Fitness Avenue, MG Road", "Bangalore, Karnataka 560001"],
  },
  {
    icon: Phone,
    title: "Call Us",
    lines: ["+91 98765 43210", "+91 80 1234 5678"],
  },
  {
    icon: Clock,
    title: "Working Hours",
    lines: ["Mon-Sat: 5:00 AM - 11:00 PM", "Sunday: 6:00 AM - 9:00 PM"],
  },
]

export function ContactSection() {
  return (
    <section id="contact" className="py-24 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <SectionHeading
          badge="Contact"
          title="Come Find Us"
          description="Ready to start? Visit us, call us, or drop us a message. We are here to help you take the first step."
        />

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8">
          {/* Contact Cards */}
          <div className="lg:col-span-2 flex flex-col gap-4 order-2 lg:order-1">
            {contactInfo.map((info, i) => (
              <ScrollReveal key={i} delay={i * 100} direction="left">
                <div className="glass-card glass-card-hover rounded-2xl p-6 transition-all duration-500 group">
                  <div className="flex items-start gap-4">
                    <Icon3D icon={info.icon} size="sm" />
                    <div>
                      <h3 className="text-sm font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                        {info.title}
                      </h3>
                      {info.lines.map((line, j) => (
                        <p key={j} className="text-sm text-muted-foreground leading-relaxed">
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}

            <ScrollReveal delay={300} direction="left">
              <Button
                className="w-full bg-[#25D366] hover:bg-[#25D366]/90 text-foreground font-semibold h-12 rounded-xl mt-2"
                asChild
              >
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle size={18} className="mr-2" />
                  Chat on WhatsApp
                </a>
              </Button>
            </ScrollReveal>
          </div>

          {/* Map */}
          <div className="lg:col-span-3 order-1 lg:order-2">
            <ScrollReveal direction="right">
              <div className="glass-card rounded-2xl overflow-hidden h-full min-h-[280px] sm:min-h-[350px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.0108855282367!2d77.60999!3d12.97238!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae16814b3a1c47%3A0x5c05a19ae4e16daa!2sMG%20Road%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: "280px", filter: "invert(90%) hue-rotate(180deg)" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Gym location on Google Maps"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
