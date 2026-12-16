"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { ArrowRightLeft, CheckCircle2, Loader2, Phone } from "lucide-react"

import type { Channel, Outcome } from "@/lib/showcase-copy"
import { cn } from "@/lib/utils"

import { ChannelBadge, SimLabel, useActiveInView, useShowcase, Waveform } from "./primitives"

const VISIBLE = 4
const CHANNELS: Channel[] = ["phone", "whatsapp", "instagram", "messenger"]

// The hero's "team inbox": requests from every channel stream in, and each one
// walks through new → handling → outcome on its own clock.
export function LiveConsole() {
  const s = useShowcase()
  const c = s.console
  const reduce = useReducedMotion()
  const [ref, inView] = useActiveInView<HTMLDivElement>(0.2)
  const [pushed, setPushed] = useState(0)

  useEffect(() => {
    if (reduce || !inView) return
    const id = setTimeout(() => setPushed((n) => n + 1), pushed === 0 ? 500 : 2700)
    return () => clearTimeout(id)
  }, [pushed, inView, reduce])

  const total = reduce ? VISIBLE : pushed
  const items = Array.from({ length: Math.min(total, VISIBLE) }, (_, i) => {
    const n = total - 1 - i
    return { ...c.events[n % c.events.length], id: n }
  })
  const latest = items[0]?.channel

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-md lg:mx-0 lg:justify-self-end">
      <div className="absolute -inset-12 -z-10 rounded-full bg-teal-soft/70 blur-3xl" />

      {/* Floating "call in progress" chip */}
      <motion.div
        initial={{ opacity: 0, x: -12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="absolute top-24 -left-10 z-10 hidden items-center gap-2.5 rounded-full border border-border bg-card px-3 py-2 shadow-lg xl:flex"
      >
        <span className="relative flex size-7 items-center justify-center rounded-full bg-success text-white">
          <span className="absolute inset-0 animate-ping rounded-full bg-success/50" />
          <Phone className="relative size-3.5" />
        </span>
        <Waveform className="text-teal" bars={6} />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="overflow-hidden rounded-2xl border border-border bg-card shadow-2xl shadow-brand/10"
      >
        <div className="flex items-center gap-2 border-b border-border bg-secondary/50 px-4 py-3">
          <span className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-danger/60" />
            <span className="size-2.5 rounded-full bg-warning/70" />
            <span className="size-2.5 rounded-full bg-success/70" />
          </span>
          <span className="ml-2 flex items-center gap-1.5 text-xs font-medium text-foreground">
            <span className="size-1.5 animate-pulse rounded-full bg-success" />
            {c.title}
          </span>
          <SimLabel className="ml-auto" />
        </div>

        <div className="flex items-center gap-1.5 overflow-hidden border-b border-border px-4 py-2.5">
          {CHANNELS.map((channel) => (
            <span
              key={channel}
              className={cn(
                "flex items-center gap-1.5 rounded-md px-2 py-1 text-[11px] font-medium transition-colors duration-300",
                latest === channel ? "bg-teal-soft text-teal-foreground" : "text-muted-foreground"
              )}
            >
              <ChannelBadge channel={channel} className="size-5 rounded-md bg-transparent [&_svg]:size-3.5" />
              <span className="hidden sm:inline">{s.common.channelNames[channel]}</span>
            </span>
          ))}
        </div>

        <div className="relative h-[300px] overflow-hidden p-3 sm:h-[396px]">
          <AnimatePresence initial={false} mode="popLayout">
            {items.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: -24, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.25 } }}
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
                className="mb-2.5"
              >
                <FeedRow {...item} channelName={s.common.channelNames[item.channel]} />
              </motion.div>
            ))}
          </AnimatePresence>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-card to-transparent" />
        </div>

        <div className="flex items-center justify-between border-t border-border px-4 py-3 text-xs text-muted-foreground">
          <span>
            <motion.span
              key={total}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block font-heading text-sm font-semibold text-foreground"
            >
              {24 + total}
            </motion.span>{" "}
            {c.handledToday}
          </span>
          <Waveform className="h-4 text-teal" bars={10} />
        </div>
      </motion.div>
    </div>
  )
}

function FeedRow({
  channel,
  channelName,
  name,
  text,
  outcome,
  kind,
}: {
  channel: Channel
  channelName: string
  name: string
  text: string
  outcome: string
  kind: Outcome
}) {
  const c = useShowcase().console
  const reduce = useReducedMotion()
  const [phase, setPhase] = useState(0)

  useEffect(() => {
    if (reduce) return
    const a = setTimeout(() => setPhase(1), 700)
    const b = setTimeout(() => setPhase(2), 2100)
    return () => {
      clearTimeout(a)
      clearTimeout(b)
    }
  }, [reduce])

  const shown = reduce ? 2 : phase

  return (
    <div
      className={cn(
        "rounded-xl border p-3 transition-colors duration-500",
        shown === 2 ? "border-border bg-card" : "border-teal/30 bg-teal-soft/40"
      )}
    >
      <div className="flex items-start gap-3">
        <ChannelBadge channel={channel} />
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <span className="truncate text-sm font-medium text-foreground">{name}</span>
            <span className="shrink-0 text-[10px] text-muted-foreground">{channelName}</span>
          </div>
          <p className="mt-0.5 truncate text-xs text-muted-foreground">{text}</p>
          <div className="mt-2 h-5">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={shown}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-medium",
                  shown === 0 && "bg-secondary text-muted-foreground",
                  shown === 1 && "bg-teal-soft text-teal-foreground",
                  shown === 2 && kind === "done" && "bg-success-soft text-success",
                  shown === 2 && kind === "transfer" && "bg-warning-soft text-warning"
                )}
              >
                {shown === 0 ? (
                  <>
                    <span className="size-1.5 rounded-full bg-current" />
                    {c.statusNew}
                  </>
                ) : shown === 1 ? (
                  <>
                    <Loader2 className="size-3 animate-spin" />
                    {c.statusWorking}
                  </>
                ) : (
                  <>
                    {kind === "transfer" ? <ArrowRightLeft className="size-3" /> : <CheckCircle2 className="size-3" />}
                    {outcome}
                  </>
                )}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}
