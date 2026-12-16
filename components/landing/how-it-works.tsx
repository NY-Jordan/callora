"use client"

import { AnimateIn } from "./animate-in"
import { useLanguage } from "./language-provider"
import { SectionHeading } from "./section-heading"
import { FlowDiagram } from "./sim/flow-diagram"
import { useShowcase } from "./sim/primitives"

export function HowItWorks() {
  const { t } = useLanguage()
  const f = useShowcase().flow
  const h = t.howItWorks

  return (
    <section id="how-it-works" className="scroll-mt-16 border-t border-border/70 bg-secondary/40 py-24 sm:py-28">
      <div className="page-container flex flex-col gap-14">
        <SectionHeading eyebrow={f.eyebrow} title={f.title} />

        <AnimateIn className="mx-auto w-full max-w-5xl">
          <FlowDiagram />
        </AnimateIn>

        <div className="grid gap-10 md:grid-cols-3 md:gap-5">
          {h.steps.map((step, i) => (
            <AnimateIn
              key={step.title}
              delay={i * 0.08}
              className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6"
            >
              <span className="font-heading flex size-10 items-center justify-center rounded-full bg-brand text-sm font-semibold text-brand-foreground">
                {i + 1}
              </span>
              <h3 className="font-heading text-lg font-semibold text-foreground">{step.title}</h3>
              <p className="text-sm leading-6 text-muted-foreground">{step.detail}</p>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  )
}
