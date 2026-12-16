"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { CheckCircle2, Phone, Sparkles } from "lucide-react"

import type { Channel } from "@/lib/showcase-copy"
import { cn } from "@/lib/utils"

import { SectionHeading } from "./section-heading"
import { ChannelBadge, SimLabel, useActiveInView, useScenario, useShowcase } from "./sim/primitives"

const ROTATE_MS = 6500

export function IndustriesSection() {
  const s = useShowcase()
  const sec = s.sectors
  const [ref, inView] = useActiveInView<HTMLDivElement>(0.3)
  // Auto-rotates until the visitor picks a sector themselves.
  const [manual, setManual] = useState(false)
  const [durations] = useState(() => sec.items.map(() => ROTATE_MS))
  const [index, setIndex] = useScenario(durations, inView && !manual)
  const item = sec.items[index]

  return (
    <section id="secteurs" className="scroll-mt-16 border-t border-border/70 py-24 sm:py-28">
      <div ref={ref} className="page-container flex flex-col gap-12">
        <SectionHeading eyebrow={sec.eyebrow} title={sec.title} description={sec.description} />

        <div className="grid gap-6 lg:grid-cols-[280px_1fr] lg:gap-10">
          <div className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-2 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0">
            {sec.items.map((sector, i) => {
              const active = i === index
              return (
                <button
                  key={sector.id}
                  type="button"
                  onClick={() => {
                    setManual(true)
                    setIndex(i)
                  }}
                  className={cn(
                    "relative shrink-0 overflow-hidden rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors",
                    active
                      ? "border-transparent bg-brand text-white"
                      : "border-border bg-card text-muted-foreground hover:text-foreground"
                  )}
                >
                  {sector.name}
                  {active && !manual ? (
                    <motion.span
                      key={`${index}-${inView}`}
                      className="absolute bottom-0 left-0 h-0.5 bg-teal"
                      initial={{ width: "0%" }}
                      animate={{ width: inView ? "100%" : "0%" }}
                      transition={{ duration: ROTATE_MS / 1000, ease: "linear" }}
                    />
                  ) : null}
                </button>
              )
            })}
            <p className="hidden px-1 pt-3 text-xs leading-5 text-muted-foreground lg:block">{sec.more}</p>
          </div>

          <div className="relative min-h-[360px] rounded-3xl border border-border bg-secondary/40 p-4 sm:p-6">
            <SimLabel className="absolute top-4 right-4" />
            <AnimatePresence mode="wait">
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col gap-5"
              >
                <h3 className="font-heading pr-24 text-xl font-semibold text-foreground">{item.name}</h3>
                <div className="grid gap-4 md:grid-cols-2">
                  <ExchangeCard
                    channel="phone"
                    label={sec.callLabel}
                    customer={item.call.caller}
                    reply={item.call.reply}
                    result={item.call.result}
                  />
                  <ExchangeCard
                    channel={item.message.channel}
                    label={`${sec.messageLabel} · ${s.common.channelNames[item.message.channel]}`}
                    customer={item.message.customer}
                    reply={item.message.reply}
                    result={item.message.result}
                    delay={0.4}
                  />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <p className="text-center text-xs text-muted-foreground lg:hidden">{sec.more}</p>
      </div>
    </section>
  )
}

function ExchangeCard({
  channel,
  label,
  customer,
  reply,
  result,
  delay = 0,
}: {
  channel: Channel
  label: string
  customer: string
  reply: string
  result: string
  delay?: number
}) {
  const appear = (extra: number) => ({
    initial: { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0 },
    transition: { delay: delay + extra, duration: 0.35 },
  })

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4">
      <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
        {channel === "phone" ? (
          <span className="flex size-8 items-center justify-center rounded-lg bg-teal-soft text-teal-foreground">
            <Phone className="size-4" />
          </span>
        ) : (
          <ChannelBadge channel={channel} />
        )}
        {label}
      </div>
      <motion.p {...appear(0.1)} className="rounded-2xl rounded-tl-sm bg-secondary px-3.5 py-2.5 text-sm text-foreground">
        {customer}
      </motion.p>
      <motion.p
        {...appear(0.7)}
        className="flex gap-2 rounded-2xl rounded-tr-sm bg-teal-soft px-3.5 py-2.5 text-sm text-teal-foreground"
      >
        <Sparkles className="mt-0.5 size-3.5 shrink-0" />
        {reply}
      </motion.p>
      <motion.span
        {...appear(1.3)}
        className="mt-auto inline-flex items-center gap-1.5 self-start rounded-full bg-success-soft px-2.5 py-1 text-xs font-semibold text-success"
      >
        <CheckCircle2 className="size-3.5" />
        {result}
      </motion.span>
    </div>
  )
}
