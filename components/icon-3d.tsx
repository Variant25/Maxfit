"use client"

import { cn } from "@/lib/utils"
import type { LucideIcon } from "lucide-react"

interface Icon3DProps {
  icon: LucideIcon
  size?: "sm" | "md" | "lg"
  className?: string
  float?: boolean
  floatDelay?: "none" | "delayed" | "slow"
}

export function Icon3D({
  icon: Icon,
  size = "md",
  className,
  float = false,
  floatDelay = "none",
}: Icon3DProps) {
  const sizeClasses = {
    sm: "w-10 h-10",
    md: "w-14 h-14",
    lg: "w-18 h-18",
  }

  const iconSizes = {
    sm: 18,
    md: 24,
    lg: 32,
  }

  const floatClasses = {
    none: float ? "animate-float" : "",
    delayed: "animate-float-delayed",
    slow: "animate-float-slow",
  }

  return (
    <div
      className={cn(
        "icon-3d rounded-xl flex items-center justify-center",
        sizeClasses[size],
        float && floatClasses[floatDelay],
        className
      )}
    >
      <Icon size={iconSizes[size]} className="text-primary" />
    </div>
  )
}
