"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight, Star, Users, Trophy, Zap } from "lucide-react"
import { Icon3D } from "./icon-3d"

function CountUp({ end, suffix = "" }: { end: number; suffix?: string }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let start = 0
    const duration = 2000
    const step = end / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= end) {
        setCount(end)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [end])

  return (
    <span>
      {count.toLocaleString()}
      {suffix}
    </span>
  )
}

export function HeroSection() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-gym.jpg"
          alt="Modern gym interior"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/60 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-background/80" />
      </div>

      {/* Floating 3D Icons */}
      <div className="absolute inset-0 pointer-events-none hidden md:block">
        <div className="absolute top-[20%] left-[8%]">
          <Icon3D icon={Zap} size="lg" float floatDelay="none" />
        </div>
        <div className="absolute top-[30%] right-[10%]">
          <Icon3D icon={Trophy} size="md" float floatDelay="delayed" />
        </div>
        <div className="absolute bottom-[25%] left-[12%]">
          <Icon3D icon={Star} size="md" float floatDelay="slow" />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center pt-20 sm:pt-24">
        <div
          className={`transition-all duration-1000 ease-out ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm font-medium text-primary">
              Now Open - Limited Spots Available
            </span>
          </div>
        </div>

        <h1
          className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground mb-6 text-balance transition-all duration-1000 delay-200 ease-out ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          Transform Your Body.
          <br />
          <span className="text-primary glow-lime">Transform Your Life.</span>
        </h1>

        <p
          className={`text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed transition-all duration-1000 delay-400 ease-out ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          Premium fitness center with world-class equipment, certified trainers,
          and personalized programs designed to help you crush your goals.
        </p>

        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 transition-all duration-1000 delay-500 ease-out ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <Button
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold text-base px-8 h-14 shadow-[0_0_30px_rgba(204,255,0,0.2)] hover:shadow-[0_0_50px_rgba(204,255,0,0.35)] transition-all duration-300 group"
            asChild
          >
            <a href="#pricing">
              Book Free Trial
              <ArrowRight
                size={18}
                className="ml-2 group-hover:translate-x-1 transition-transform"
              />
            </a>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-border/50 text-foreground hover:bg-secondary hover:text-foreground font-semibold text-base px-8 h-14 transition-all duration-300"
            asChild
          >
            <a href="#about">Explore More</a>
          </Button>
        </div>

        {/* Stats */}
        <div
          className={`grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 transition-all duration-1000 delay-700 ease-out ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {[
            { value: 5000, suffix: "+", label: "Active Members" },
            { value: 50, suffix: "+", label: "Expert Trainers" },
            { value: 15, suffix: "+", label: "Years Experience" },
            { value: 4.8, suffix: "", label: "Google Rating" },
          ].map((stat, i) => (
            <div key={i} className="glass-card rounded-xl p-3 sm:p-4 md:p-6 glow-border">
              <div className="flex items-center justify-center gap-1 mb-1">
                {stat.label === "Google Rating" && (
                  <Star size={16} className="text-primary fill-primary sm:w-[18px] sm:h-[18px]" />
                )}
                <span className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground">
                  {stat.label === "Google Rating" ? (
                    stat.value
                  ) : (
                    <CountUp end={stat.value} suffix={stat.suffix} />
                  )}
                  {stat.label === "Google Rating" && stat.suffix}
                </span>
              </div>
              <p className="text-xs md:text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
        <span className="text-xs text-muted-foreground tracking-widest uppercase">
          Scroll
        </span>
        <div className="w-5 h-8 rounded-full border-2 border-muted-foreground/40 flex justify-center pt-1.5">
          <div className="w-1 h-2 bg-primary rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  )
}
