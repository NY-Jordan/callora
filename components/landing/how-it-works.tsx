"use client"

import { AnimateIn } from "./animate-in"
import { useLanguage } from "./language-provider"
import { SectionHeading } from "./section-heading"

export function HowItWorks() {
  const { t } = useLanguage()
  const h = t.howItWorks

  return (
    <section id="how-it-works" className="scroll-mt-16 border-t border-border/70 py-24 sm:py-28">
      <div className="page-container flex flex-col gap-14">
        <SectionHeading eyebrow={h.eyebrow} title={h.title} />

        <div className="grid gap-10 md:grid-cols-3 md:gap-5">
          {h.steps.map((step, i) => (
            <AnimateIn key={step.title} delay={i * 0.08} className="flex flex-col gap-4">
                <span className="font-heading flex size-11 items-center justify-center rounded-full bg-brand text-base font-semibold text-brand-foreground">
                  {i + 1}
                </span>
                <h3 className="font-heading text-lg font-semibold text-foreground">{step.title}</h3>
                <p className="max-w-sm text-sm leading-6 text-muted-foreground">{step.detail}</p>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  )
}
