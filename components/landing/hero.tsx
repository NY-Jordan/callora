"use client"

import { motion } from "framer-motion"
import { ArrowRight, CheckCircle2, MessageCircle, Phone } from "lucide-react"

import { LinkButton } from "@/components/ui/button"

import { useLanguage } from "./language-provider"

export function Hero() {
  const { t } = useLanguage()

  return (
    <section id="top" className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28 lg:pt-28">
      <div className="bg-grid-fade absolute inset-0 -z-10" />

      <div className="page-container grid items-center gap-16 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
        <div className="flex flex-col items-start gap-7">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-3.5 py-1.5 text-xs font-medium text-muted-foreground"
          >
            <span className="size-1.5 rounded-full bg-teal" />
            {t.hero.eyebrow}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="font-heading text-4xl leading-[1.05] font-semibold tracking-tight text-balance text-foreground sm:text-5xl lg:text-6xl"
          >
            {t.hero.headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="max-w-xl text-lg leading-7 text-pretty text-muted-foreground sm:text-xl sm:leading-8"
          >
            {t.hero.subhead}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
          >
            <LinkButton href="#solutions" size="lg" className="gap-2">
              {t.hero.ctaPrimary}
              <ArrowRight className="size-4" />
            </LinkButton>
            <LinkButton href="#contact" variant="outline" size="lg">
              {t.hero.ctaSecondary}
            </LinkButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm text-muted-foreground"
          >
            {t.hero.badges.map((badge, i) => (
              <span key={badge} className="flex items-center gap-x-6">
                {i > 0 ? <span className="h-1 w-1 rounded-full bg-border" /> : null}
                <span>{badge}</span>
              </span>
            ))}
          </motion.div>
        </div>

        <HeroVisual />
      </div>
    </section>
  )
}

// Two stacked "inbox" cards, one per product, converging on a single team
// summary: the brand promise (every channel answered) in one picture.
function HeroVisual() {
  const { t } = useLanguage()
  const v = t.hero.visual

  const cards = [
    { icon: Phone, label: v.callLabel, line: v.callLine, status: v.callStatus, offset: "lg:-translate-x-6" },
    {
      icon: MessageCircle,
      label: v.messageLabel,
      line: v.messageLine,
      status: v.messageStatus,
      offset: "lg:translate-x-6",
    },
  ]

  return (
    <div className="relative mx-auto flex w-full max-w-md flex-col gap-4 lg:mx-0 lg:justify-self-end">
      <div className="absolute -inset-10 -z-10 rounded-full bg-teal-soft/60 blur-3xl" />

      {cards.map((card, i) => (
        <motion.div
          key={card.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
          className={`rounded-2xl border border-border bg-card p-5 shadow-lg shadow-brand/5 ${card.offset}`}
        >
          <div className="flex items-center gap-3">
            <span className="flex size-9 items-center justify-center rounded-xl bg-teal-soft text-teal-foreground">
              <card.icon className="size-4" />
            </span>
            <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              {card.label}
            </span>
            <span className="ml-auto size-2 animate-pulse rounded-full bg-teal" />
          </div>
          <p className="mt-4 text-base font-medium text-foreground">{card.line}</p>
          <p className="mt-3 flex items-center gap-1.5 text-sm text-teal-foreground">
            <CheckCircle2 className="size-4" />
            {card.status}
          </p>
        </motion.div>
      ))}

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="flex items-center justify-center gap-2 self-center rounded-full bg-brand px-4 py-2 text-sm font-medium text-brand-foreground shadow-md"
      >
        <span className="size-1.5 rounded-full bg-success" />
        {v.summary}
      </motion.div>
    </div>
  )
}
