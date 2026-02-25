"use client"

import { Dumbbell } from "lucide-react"

const footerLinks = {
  "Quick Links": [
    { label: "About", href: "#about" },
    { label: "Programs", href: "#programs" },
    { label: "Pricing", href: "#pricing" },
    { label: "Contact", href: "#contact" },
  ],
  Programs: [
    { label: "Weight Loss", href: "#programs" },
    { label: "Muscle Gain", href: "#programs" },
    { label: "Personal Training", href: "#programs" },
    { label: "Yoga & Zumba", href: "#programs" },
  ],
  Support: [
    { label: "FAQ", href: "#faq" },
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Careers", href: "#" },
  ],
}

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-card/50">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-2">
            <a href="#" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                <Dumbbell size={22} className="text-primary-foreground" />
              </div>
              <span className="text-xl font-bold tracking-tight text-foreground">
                MAXFIT
              </span>
            </a>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
              Premium fitness center committed to transforming lives since 2010.
              Where passion meets performance and every rep counts.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-semibold text-foreground mb-4">
                {title}
              </h4>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors duration-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-border/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} MAXFIT. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Designed with dedication for your fitness journey.
          </p>
        </div>
      </div>
    </footer>
  )
}
