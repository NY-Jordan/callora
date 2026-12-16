"use client"

import { AnimatePresence, motion } from "framer-motion"
import { CheckCheck, Sparkles, UserRound } from "lucide-react"

import { productUrls } from "@/lib/site-config"
import { cn } from "@/lib/utils"

import { ChannelBadge, SimLabel, Typed, useActiveInView, useScenario, useShowcase } from "./primitives"
import { ShowcaseLayout } from "./showcase-layout"

// Per conversation: message arrives · intent detected · reply typed · result.
const PER_SCENARIO = [1600, 1900, 4400, 2800]
const SUB_STEPS = PER_SCENARIO.length
// One full pass through the three conversations.
const DURATIONS = [...PER_SCENARIO, ...PER_SCENARIO, ...PER_SCENARIO]

export function MessageShowcase() {
  const s = useShowcase()
  const m = s.message
  const scenarios = m.scenarios
  const [ref, inView] = useActiveInView<HTMLDivElement>(0.35)
  const [step, setStep] = useScenario(DURATIONS, inView)
  const index = Math.floor(step / SUB_STEPS) % scenarios.length
  const sub = step % SUB_STEPS

  return (
    <ShowcaseLayout
      id="message-ai"
      eyebrow={m.eyebrow}
      title={m.title}
      description={m.description}
      steps={m.steps}
      activeStep={sub}
      onStepSelect={(i) => setStep(index * SUB_STEPS + i)}
      cta={m.cta}
      href={productUrls.message}
      reverse
      tinted
      simRef={ref}
    >
      <div className="relative mx-auto w-full max-w-xl">
        <div className="absolute -inset-10 -z-10 rounded-full bg-teal/15 blur-3xl" />

        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-2xl shadow-brand/10">
          <div className="flex items-center gap-2 border-b border-border px-4 py-3">
            <Sparkles className="size-4 text-teal" />
            <span className="text-sm font-semibold text-foreground">{m.chat.inbox}</span>
            <SimLabel className="ml-auto" />
          </div>

          <div className="grid h-[480px] grid-cols-1 sm:grid-cols-[190px_1fr]">
            {/* Conversation list — click to jump to a channel */}
            <div className="hidden flex-col border-r border-border bg-secondary/40 sm:flex">
              {scenarios.map((sc, i) => {
                const active = i === index
                return (
                  <button
                    key={sc.channel}
                    type="button"
                    onClick={() => setStep(i * SUB_STEPS)}
                    className={cn(
                      "relative flex items-center gap-2.5 border-b border-border px-3 py-3.5 text-left transition-colors",
                      active ? "bg-card" : "hover:bg-card/60"
                    )}
                  >
                    {active ? (
                      <motion.span layoutId="msg-active" className="absolute inset-y-0 left-0 w-0.5 bg-teal" />
                    ) : null}
                    <ChannelBadge channel={sc.channel} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-xs font-semibold text-foreground">{sc.customer}</span>
                      <span className="block truncate text-[11px] text-muted-foreground">{sc.message}</span>
                    </span>
                    {i > index ? <span className="size-2 shrink-0 rounded-full bg-teal" /> : null}
                  </button>
                )
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.3 }}
                className="flex min-h-0 flex-col"
              >
                <Conversation scenarioIndex={index} sub={sub} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </ShowcaseLayout>
  )
}

function Conversation({ scenarioIndex, sub }: { scenarioIndex: number; sub: number }) {
  const s = useShowcase()
  const m = s.message
  const sc = m.scenarios[scenarioIndex]

  return (
    <>
      <div className="flex items-center gap-2.5 border-b border-border px-4 py-3">
        <ChannelBadge channel={sc.channel} />
        <div className="flex flex-col">
          <span className="text-sm font-semibold text-foreground">{sc.customer}</span>
          <span className="text-[11px] text-muted-foreground">{s.common.channelNames[sc.channel]}</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 overflow-hidden p-4">
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="flex max-w-[85%] items-end gap-2 self-start"
        >
          <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary text-muted-foreground">
            <UserRound className="size-3.5" />
          </span>
          <span className="rounded-2xl rounded-bl-sm bg-secondary px-3.5 py-2.5 text-sm leading-5 text-foreground">
            {sc.message}
          </span>
        </motion.div>

        <AnimatePresence>
          {sub >= 1 ? (
            <motion.span
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-1.5 self-center rounded-full border border-teal/30 bg-teal-soft px-3 py-1 text-[11px] font-medium text-teal-foreground"
            >
              <Sparkles className="size-3" />
              {m.chat.intentLabel} : {sc.intent}
            </motion.span>
          ) : null}
        </AnimatePresence>

        {sub === 1 ? (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-1.5 self-end rounded-2xl rounded-br-sm bg-teal-soft px-3.5 py-3 text-xs text-teal-foreground"
          >
            {[0, 1, 2].map((d) => (
              <motion.span
                key={d}
                className="size-1.5 rounded-full bg-current"
                animate={{ opacity: [0.3, 1, 0.3], y: [0, -2, 0] }}
                transition={{ duration: 0.9, repeat: Infinity, delay: d * 0.15 }}
              />
            ))}
            <span className="ml-1">{m.chat.typing}</span>
          </motion.span>
        ) : null}

        {sub >= 2 ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex max-w-[85%] flex-col items-end gap-1 self-end"
          >
            <span className="rounded-2xl rounded-br-sm bg-teal px-3.5 py-2.5 text-sm leading-5 text-white">
              {sub === 2 ? <Typed text={sc.reply} cps={55} /> : sc.reply}
            </span>
            {sub >= 3 ? (
              <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
                <CheckCheck className="size-3 text-teal" />
                {m.chat.sent}
              </span>
            ) : null}
          </motion.div>
        ) : null}

        <AnimatePresence>
          {sub >= 3 ? (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "mt-auto flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-medium",
                sc.handoff ? "bg-warning-soft text-warning" : "bg-success-soft text-success"
              )}
            >
              <CheckCheck className="size-4" />
              {sc.result}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </>
  )
}
