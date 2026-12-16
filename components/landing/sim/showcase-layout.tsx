"use client"

import type { ReactNode, Ref } from "react"
import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"

import { LinkButton } from "@/components/ui/button"
import { cn } from "@/lib/utils"

import { AnimateIn } from "../animate-in"
import { SectionHeading } from "../section-heading"

type Step = { title: string; detail: string }

// Text + step list on one side, live simulation on the other. The step list
// follows the simulation: `activeStep` lights up the matching item.
export function ShowcaseLayout({
  id,
  eyebrow,
  title,
  description,
  steps,
  activeStep,
  onStepSelect,
  cta,
  href,
  reverse,
  tinted,
  simRef,
  children,
}: {
  id: string
  eyebrow: string
  title: string
  description: string
  steps: Step[]
  activeStep: number
  onStepSelect?: (index: number) => void
  cta: string
  href: string
  reverse?: boolean
  tinted?: boolean
  simRef?: Ref<HTMLDivElement>
  children: ReactNode
}) {
  return (
    <section
      id={id}
      className={cn("scroll-mt-16 overflow-hidden border-t border-border/70 py-24 sm:py-28", tinted && "bg-secondary/40")}
    >
      <div className="page-container grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div className={cn("flex flex-col gap-8", reverse && "lg:order-2")}>
          <SectionHeading eyebrow={eyebrow} title={title} description={description} align="left" />

          <AnimateIn delay={0.1} className="flex flex-col gap-1">
            {steps.map((step, i) => {
              const active = i === activeStep
              const Tag = onStepSelect ? "button" : "div"
              return (
                <Tag
                  key={step.title}
                  {...(onStepSelect ? { type: "button" as const, onClick: () => onStepSelect(i) } : {})}
                  className={cn(
                    "relative flex gap-4 rounded-xl px-4 py-3 text-left transition-colors duration-300",
                    active ? "bg-card shadow-sm" : "hover:bg-card/60"
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId={`${id}-step-indicator`}
                      className="absolute inset-y-3 left-0 w-1 rounded-full bg-teal"
                      transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    />
                  ) : null}
                  <span
                    className={cn(
                      "font-heading flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition-colors duration-300",
                      active ? "bg-teal text-white" : "bg-secondary text-muted-foreground"
                    )}
                  >
                    {i + 1}
                  </span>
                  <span className="flex flex-col gap-0.5">
                    <span
                      className={cn(
                        "text-sm font-semibold transition-colors duration-300",
                        active ? "text-foreground" : "text-muted-foreground"
                      )}
                    >
                      {step.title}
                    </span>
                    <span className="text-sm leading-6 text-muted-foreground">{step.detail}</span>
                  </span>
                </Tag>
              )
            })}
          </AnimateIn>

          <div>
            <LinkButton href={href} className="gap-1.5">
              {cta}
              <ArrowUpRight className="size-4" />
            </LinkButton>
          </div>
        </div>

        <AnimateIn delay={0.15} className={cn("flex justify-center", reverse && "lg:order-1")}>
          <div ref={simRef} className="w-full">
            {children}
          </div>
        </AnimateIn>
      </div>
    </section>
  )
}
