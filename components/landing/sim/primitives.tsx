"use client"

import { useEffect, useRef, useState, type SVGProps } from "react"
import { motion, useInView, useReducedMotion } from "framer-motion"
import { Phone } from "lucide-react"
import { siInstagram, siMessenger, siWhatsapp } from "simple-icons"

import { showcaseCopy, type Channel } from "@/lib/showcase-copy"
import { cn } from "@/lib/utils"

import { useLanguage } from "../language-provider"

export function useShowcase() {
  return showcaseCopy[useLanguage().locale]
}

// Ref + "is it worth animating right now" flag: simulations pause when off
// screen so a long page never runs several timers in the background.
export function useActiveInView<T extends Element>(amount = 0.25) {
  const ref = useRef<T>(null)
  const inView = useInView(ref, { amount })
  return [ref, inView] as const
}

// Steps through `durations` (ms per step) in a loop while `active`.
// With reduced motion it pins the last step, i.e. the finished state.
export function useScenario(durations: number[], active: boolean) {
  const reduce = useReducedMotion()
  const [step, setStep] = useState(0)
  const current = durations[step]

  useEffect(() => {
    if (reduce || !active) return
    const id = setTimeout(() => setStep((s) => (s + 1) % durations.length), current)
    return () => clearTimeout(id)
  }, [step, current, active, reduce, durations.length])

  return [reduce ? durations.length - 1 : step, setStep] as const
}

// Types `text` once, from the moment it mounts. Remount (key) to replay.
export function Typed({ text, cps = 45, className }: { text: string; cps?: number; className?: string }) {
  const reduce = useReducedMotion()
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (reduce) return
    const id = setInterval(() => {
      setCount((c) => {
        if (c >= text.length) {
          clearInterval(id)
          return c
        }
        return c + 1
      })
    }, 1000 / cps)
    return () => clearInterval(id)
  }, [text, cps, reduce])

  const done = reduce || count >= text.length
  return (
    <span className={className}>
      {reduce ? text : text.slice(0, count)}
      {done ? null : <span className="ml-0.5 inline-block h-[1em] w-px translate-y-[0.15em] animate-pulse bg-current" />}
    </span>
  )
}

const brand = { whatsapp: siWhatsapp, instagram: siInstagram, messenger: siMessenger }

export const channelTint: Record<Channel, string> = {
  phone: "bg-teal-soft text-teal-foreground",
  whatsapp: "bg-[#25D366]/12",
  instagram: "bg-[#FF0069]/10",
  messenger: "bg-[#0866FF]/10",
}

export function ChannelGlyph({ channel, ...props }: { channel: Channel } & SVGProps<SVGSVGElement>) {
  if (channel === "phone") return <Phone {...(props as object)} />
  const icon = brand[channel]
  return (
    <svg viewBox="0 0 24 24" fill={`#${icon.hex}`} aria-hidden="true" {...props}>
      <path d={icon.path} />
    </svg>
  )
}

export function ChannelBadge({ channel, className }: { channel: Channel; className?: string }) {
  return (
    <span className={cn("flex size-8 shrink-0 items-center justify-center rounded-lg", channelTint[channel], className)}>
      <ChannelGlyph channel={channel} className="size-4" />
    </span>
  )
}

export function SimLabel({ className }: { className?: string }) {
  const s = useShowcase()
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-border bg-background/80 px-2 py-0.5 text-[10px] font-medium tracking-wide text-muted-foreground uppercase",
        className
      )}
    >
      <span className="size-1.5 animate-pulse rounded-full bg-teal" />
      {s.common.simulation}
    </span>
  )
}

// Voice activity bars. Each bar loops through its own heights so the motion
// never looks mechanical.
export function Waveform({
  active = true,
  bars = 5,
  className,
  barClassName,
}: {
  active?: boolean
  bars?: number
  className?: string
  barClassName?: string
}) {
  const reduce = useReducedMotion()
  return (
    <span className={cn("flex h-5 items-center gap-0.5", className)} aria-hidden="true">
      {Array.from({ length: bars }, (_, i) => (
        <motion.span
          key={i}
          className={cn("h-full w-0.5 origin-center rounded-full bg-current", barClassName)}
          initial={{ scaleY: 0.25 }}
          animate={
            active && !reduce
              ? { scaleY: i % 2 ? [0.3, 1, 0.4, 0.8, 0.3] : [0.25, 0.6, 1, 0.5, 0.25] }
              : { scaleY: 0.25 }
          }
          transition={{ duration: 0.9 + (i % 3) * 0.2, repeat: Infinity, ease: "easeInOut", delay: i * 0.08 }}
        />
      ))}
    </span>
  )
}
