"use client"

import { AnimatePresence, motion } from "framer-motion"
import { CheckCircle2, UserRound, XCircle } from "lucide-react"

import { cn } from "@/lib/utils"

import { SectionHeading } from "../section-heading"
import { ChannelBadge, SimLabel, useActiveInView, useScenario, useShowcase } from "./primitives"

const EVENTS = 8
const REVEAL = 650
const HOLD = 3400
const PASS = [...Array<number>(EVENTS).fill(REVEAL), HOLD]
// First pass "without Callora", second pass "with Callora", then loop.
const DURATIONS = [...PASS, ...PASS]

export function DayTimeline() {
  const d = useShowcase().day
  const [ref, inView] = useActiveInView<HTMLDivElement>(0.3)
  const [step, setStep] = useScenario(DURATIONS, inView)

  const withCallora = step >= PASS.length
  const revealed = Math.min((step % PASS.length) + 1, EVENTS)
  const finished = step % PASS.length === EVENTS
  const missedCount = d.events.filter((e) => e.missed).length

  const modes = [
    { key: "without", label: d.without, active: !withCallora, start: 0 },
    { key: "with", label: d.with, active: withCallora, start: PASS.length },
  ]

  return (
    <section className="scroll-mt-16 border-t border-border/70 py-24 sm:py-28">
      <div ref={ref} className="page-container flex flex-col items-center gap-12">
        <SectionHeading eyebrow={d.eyebrow} title={d.title} description={d.description} />

        <div className="relative flex rounded-full border border-border bg-secondary p-1">
          {modes.map((mode) => (
            <button
              key={mode.key}
              type="button"
              onClick={() => setStep(mode.start)}
              className={cn(
                "relative z-10 rounded-full px-5 py-2 text-sm font-medium transition-colors duration-300",
                mode.active ? (mode.key === "with" ? "text-white" : "text-foreground") : "text-muted-foreground"
              )}
            >
              {mode.active ? (
                <motion.span
                  layoutId="day-mode"
                  className={cn("absolute inset-0 -z-10 rounded-full shadow-sm", mode.key === "with" ? "bg-teal" : "bg-card")}
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              ) : null}
              {mode.label}
            </button>
          ))}
        </div>

        <div className="w-full">
          <div className="mb-6 flex items-center justify-between text-xs text-muted-foreground">
            <span>{d.simulatedDay}</span>
            <SimLabel />
          </div>

          {/* Track with a play-head that sweeps through the day */}
          <div className="relative mb-6 hidden h-1.5 rounded-full bg-secondary lg:block">
            <motion.div
              className={cn("absolute inset-y-0 left-0 rounded-full", withCallora ? "bg-teal" : "bg-danger/70")}
              animate={{ width: `${(revealed / EVENTS) * 100}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
            {d.events.map((event, i) => {
              const shown = i < revealed
              const lost = shown && !withCallora && event.missed
              const ok = shown && (withCallora || !event.missed)

              return (
                <motion.div
                  key={event.time}
                  animate={{ opacity: shown ? 1 : 0.35, y: shown ? 0 : 6 }}
                  transition={{ duration: 0.35 }}
                  className={cn(
                    "flex flex-col gap-2.5 rounded-xl border p-3 transition-colors duration-500",
                    !shown && "border-dashed border-border bg-card",
                    lost && "border-danger/40 bg-danger-soft/60",
                    ok && withCallora && "border-teal/40 bg-teal-soft/50",
                    ok && !withCallora && "border-border bg-card"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-heading text-sm font-semibold text-foreground tabular-nums">{event.time}</span>
                    <ChannelBadge channel={event.channel} className="size-6 rounded-md [&_svg]:size-3" />
                  </div>
                  <span className="text-xs leading-4 font-medium text-foreground">{event.label}</span>
                  <span className="text-[11px] leading-4 text-muted-foreground">{event.situation}</span>

                  <div className="mt-auto h-5">
                    <AnimatePresence mode="wait">
                      {shown ? (
                        <motion.span
                          key={`${withCallora}-${event.missed}`}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          className={cn(
                            "inline-flex items-center gap-1 text-[11px] font-semibold",
                            lost && "text-danger",
                            ok && withCallora && "text-teal-foreground",
                            ok && !withCallora && "text-muted-foreground"
                          )}
                        >
                          {lost ? (
                            <XCircle className="size-3.5" />
                          ) : withCallora ? (
                            <CheckCircle2 className="size-3.5" />
                          ) : (
                            <UserRound className="size-3.5" />
                          )}
                          {lost ? d.missedLabel : withCallora ? event.handled : d.answeredLabel}
                        </motion.span>
                      ) : null}
                    </AnimatePresence>
                  </div>
                </motion.div>
              )
            })}
          </div>

          <div className="mt-8 flex h-14 items-center justify-center">
            <AnimatePresence mode="wait">
              {finished ? (
                <motion.p
                  key={String(withCallora)}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className={cn(
                    "font-heading flex items-center gap-2 rounded-full px-5 py-2.5 text-base font-semibold sm:text-lg",
                    withCallora ? "bg-teal text-white" : "bg-danger-soft text-danger"
                  )}
                >
                  {withCallora ? <CheckCircle2 className="size-5" /> : <XCircle className="size-5" />}
                  {withCallora ? d.handledSummary(EVENTS) : d.lostSummary(missedCount, EVENTS)}
                </motion.p>
              ) : null}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
