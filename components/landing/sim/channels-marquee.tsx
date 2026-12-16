"use client"

import { Sparkles } from "lucide-react"

import { useShowcase } from "./primitives"

export function ChannelsMarquee() {
  const items = useShowcase().marquee

  return (
    <div className="relative overflow-hidden border-y border-border/70 bg-brand py-4">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-brand to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-brand to-transparent" />
      <div className="animate-marquee flex w-max gap-8">
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            aria-hidden={i >= items.length}
            className="flex shrink-0 items-center gap-8 text-sm font-medium whitespace-nowrap text-white/80"
          >
            {item}
            <Sparkles className="size-3.5 text-teal" />
          </span>
        ))}
      </div>
    </div>
  )
}
