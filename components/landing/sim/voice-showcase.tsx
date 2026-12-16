"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { CalendarCheck, FileText, Phone, PhoneIncoming } from "lucide-react"

import { productUrls } from "@/lib/site-config"
import { cn } from "@/lib/utils"

import { ShowcaseLayout } from "./showcase-layout"
import { SimLabel, Typed, useActiveInView, useScenario, useShowcase, Waveform } from "./primitives"

// Sim steps: ringing · Ora greets · caller asks · Ora books · summary.
const DURATIONS = [2400, 3800, 3800, 4200, 5000]
// Which step of the left-hand list each sim step belongs to, and back.
const LIST_FOR_STEP = [0, 1, 1, 2, 3]
const STEP_FOR_LIST = [0, 1, 3, 4]

export function VoiceShowcase() {
  const s = useShowcase()
  const v = s.voice
  const [ref, inView] = useActiveInView<HTMLDivElement>(0.35)
  const [step, setStep] = useScenario(DURATIONS, inView)

  return (
    <ShowcaseLayout
      id="voice-ai"
      eyebrow={v.eyebrow}
      title={v.title}
      description={v.description}
      steps={v.steps}
      activeStep={LIST_FOR_STEP[step]}
      onStepSelect={(i) => setStep(STEP_FOR_LIST[i])}
      cta={v.cta}
      href={productUrls.voice}
      simRef={ref}
    >
      <PhoneSim step={step} />
    </ShowcaseLayout>
  )
}

function PhoneSim({ step }: { step: number }) {
  const p = useShowcase().voice.phone
  const ringing = step === 0
  // Lines visible so far: step 1 → first line, step 2 → two, step ≥3 → all.
  const visibleLines = Math.min(Math.max(step, 0), p.lines.length)

  return (
    <div className="relative mx-auto w-full max-w-sm">
      <div className="absolute -inset-10 -z-10 rounded-full bg-teal/15 blur-3xl" />

      <div className="relative overflow-hidden rounded-[2.5rem] border-[10px] border-brand bg-brand shadow-2xl shadow-brand/30">
        <div className="absolute top-2 left-1/2 z-20 h-5 w-24 -translate-x-1/2 rounded-full bg-black/60" />

        <div className="relative flex h-[560px] flex-col bg-[radial-gradient(circle_at_50%_0%,color-mix(in_oklch,var(--teal),transparent_55%),transparent_60%)] px-5 pt-12 pb-5 text-white">
          <SimLabel className="absolute top-9 right-4 border-white/15 bg-white/10 text-white/70" />

          {/* Caller header — shrinks once the call is answered */}
          <motion.div layout className={cn("flex flex-col items-center text-center", ringing ? "mt-16 gap-4" : "gap-2")}>
            <motion.span
              layout
              className={cn(
                "relative flex items-center justify-center rounded-full bg-white/10",
                ringing ? "size-24" : "size-12"
              )}
            >
              {ringing ? (
                <>
                  <span className="absolute inset-0 animate-ping rounded-full bg-teal/40" />
                  <span className="absolute -inset-3 animate-pulse rounded-full border border-white/10" />
                </>
              ) : null}
              <PhoneIncoming className={cn("relative", ringing ? "size-9" : "size-5")} />
            </motion.span>
            <motion.div layout className="flex flex-col gap-0.5">
              <span className={cn("font-heading font-semibold", ringing ? "text-2xl" : "text-base")}>{p.caller}</span>
              <span className="text-xs text-white/60">{ringing ? `${p.incoming} · ${p.time}` : p.time}</span>
            </motion.div>
            {!ringing ? (
              <motion.span
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 rounded-full bg-success/20 px-3 py-1 text-xs font-medium text-white"
              >
                <span className="size-1.5 animate-pulse rounded-full bg-success" />
                {p.live} · <CallTimer />
                <Waveform className="h-3.5 text-success" bars={5} active={step < 4} />
              </motion.span>
            ) : null}
          </motion.div>

          {ringing ? (
            <div className="mt-auto flex justify-center pb-6">
              <motion.span
                animate={{ rotate: [0, -12, 12, -12, 12, 0] }}
                transition={{ duration: 0.8, repeat: Infinity, repeatDelay: 0.4 }}
                className="flex size-16 items-center justify-center rounded-full bg-success shadow-lg shadow-success/40"
              >
                <Phone className="size-7" />
              </motion.span>
            </div>
          ) : (
            <div className="mt-5 flex flex-1 flex-col gap-3 overflow-hidden">
              {p.lines.slice(0, visibleLines).map((line, i) => {
                const ora = line.who === "ora"
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={cn("flex max-w-[88%] flex-col gap-1", ora ? "self-start" : "self-end items-end")}
                  >
                    <span className="text-[10px] font-medium tracking-wide text-white/50 uppercase">
                      {ora ? p.speakerOra : p.speakerCaller}
                    </span>
                    <span
                      className={cn(
                        "rounded-2xl px-3.5 py-2.5 text-[13px] leading-5",
                        ora ? "rounded-tl-sm bg-teal text-white" : "rounded-tr-sm bg-white/12 text-white/90"
                      )}
                    >
                      {/* Only the newest line types; earlier ones are already "said". */}
                      {i === visibleLines - 1 && step <= 3 ? <Typed text={line.text} cps={50} /> : line.text}
                    </span>
                  </motion.div>
                )
              })}

              <AnimatePresence>
                {step >= 3 ? (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ delay: step === 3 ? 1.6 : 0 }}
                    className="flex items-center gap-2 self-start rounded-full bg-success/20 px-3 py-1.5 text-xs font-medium text-white"
                  >
                    <CalendarCheck className="size-3.5 text-success" />
                    {p.action}
                  </motion.span>
                ) : null}
              </AnimatePresence>
            </div>
          )}

          {/* Summary card slides over the transcript at the end of the call */}
          <AnimatePresence>
            {step === 4 ? (
              <motion.div
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                exit={{ y: "110%" }}
                transition={{ type: "spring", stiffness: 260, damping: 30 }}
                className="absolute inset-x-3 bottom-3 rounded-2xl bg-card p-4 text-foreground shadow-2xl"
              >
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <span className="flex size-7 items-center justify-center rounded-lg bg-teal-soft text-teal-foreground">
                    <FileText className="size-3.5" />
                  </span>
                  {p.summaryTitle}
                </div>
                <dl className="mt-3 flex flex-col gap-2">
                  {p.summary.map((row, i) => (
                    <motion.div
                      key={row.label}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + i * 0.15 }}
                      className="flex items-center justify-between gap-3 rounded-lg bg-secondary px-3 py-2 text-xs"
                    >
                      <dt className="text-muted-foreground">{row.label}</dt>
                      <dd className={cn("font-medium", i === 2 ? "text-danger" : "text-foreground")}>{row.value}</dd>
                    </motion.div>
                  ))}
                </dl>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

// mm:ss since the call was answered (mounts when the call starts).
function CallTimer() {
  const reduce = useReducedMotion()
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    if (reduce) return
    const id = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => clearInterval(id)
  }, [reduce])

  const shown = reduce ? 42 : seconds
  return (
    <span className="tabular-nums">
      {String(Math.floor(shown / 60)).padStart(2, "0")}:{String(shown % 60).padStart(2, "0")}
    </span>
  )
}
