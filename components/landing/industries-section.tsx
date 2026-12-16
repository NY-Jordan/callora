"use client"

import { AnimateIn } from "./animate-in"
import { useLanguage } from "./language-provider"
import { SectionHeading } from "./section-heading"

export function IndustriesSection() {
  const { t } = useLanguage()
  const ind = t.industries

  return (
    <section id="secteurs" className="scroll-mt-16 border-t border-border/70 bg-secondary/40 py-24 sm:py-28">
      <div className="page-container flex flex-col items-center gap-12">
        <SectionHeading eyebrow={ind.eyebrow} title={ind.title} description={ind.description} />

        <AnimateIn className="flex max-w-3xl flex-wrap justify-center gap-3">
          {ind.items.map((item) => (
            <span
              key={item}
              className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground"
            >
              {item}
            </span>
          ))}
        </AnimateIn>
      </div>
    </section>
  )
}
