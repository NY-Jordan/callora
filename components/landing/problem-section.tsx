"use client"

import { MessageSquareDashed, PhoneMissed, Repeat } from "lucide-react"

import { AnimateIn } from "./animate-in"
import { useLanguage } from "./language-provider"
import { SectionHeading } from "./section-heading"

const icons = [PhoneMissed, MessageSquareDashed, Repeat]

export function ProblemSection() {
  const { t } = useLanguage()
  const p = t.problem

  return (
    <section className="border-t border-border/70 bg-secondary/40 py-24 sm:py-28">
      <div className="page-container flex flex-col gap-14">
        <SectionHeading eyebrow={p.eyebrow} title={p.title} description={p.description} />

        <div className="grid gap-5 md:grid-cols-3">
          {p.items.map((item, i) => {
            const Icon = icons[i]
            return (
              <AnimateIn
                key={item.title}
                delay={i * 0.08}
                className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6"
              >
                <span className="flex size-10 items-center justify-center rounded-xl bg-danger-soft text-danger">
                  <Icon className="size-5" />
                </span>
                <h3 className="font-heading text-lg font-semibold text-foreground">{item.title}</h3>
                <p className="text-sm leading-6 text-muted-foreground">{item.detail}</p>
              </AnimateIn>
            )
          })}
        </div>
      </div>
    </section>
  )
}
