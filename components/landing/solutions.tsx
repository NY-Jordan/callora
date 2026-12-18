"use client"

import { ArrowUpRight, Check, MessageCircle, Phone } from "lucide-react"

import { LinkButton } from "@/components/ui/button"
import { productUrls, type ProductId } from "@/lib/site-config"
import { cn } from "@/lib/utils"

import { AnimateIn } from "./animate-in"
import { useLanguage } from "./language-provider"
import { SectionHeading } from "./section-heading"

const productIcons = { voice: Phone, message: MessageCircle } as const
const productOrder: ProductId[] = ["voice", "message"]

export function Solutions() {
  const { t } = useLanguage()
  const s = t.solutions

  return (
    <section id="solutions" className="scroll-mt-16 border-t border-border/70 py-24 sm:py-28">
      <div className="page-container flex flex-col gap-14">
        <SectionHeading eyebrow={s.eyebrow} title={s.title} description={s.description} />

        <div className="grid gap-6 lg:grid-cols-2">
          {productOrder.map((id, i) => {
            const product = s[id]
            const Icon = productIcons[id]
            const featured = id === "voice"

            return (
              <AnimateIn
                key={id}
                delay={i * 0.1}
                className={cn(
                  "flex flex-col gap-7 rounded-3xl border p-7 sm:p-9",
                  featured ? "border-transparent bg-brand text-brand-foreground" : "border-border bg-card"
                )}
              >
                <div className="flex items-center justify-between gap-4">
                  <span
                    className={cn(
                      "flex size-12 items-center justify-center rounded-2xl",
                      featured ? "bg-white/10 text-white" : "bg-teal-soft text-teal-foreground"
                    )}
                  >
                    <Icon className="size-5" />
                  </span>
                  <span
                    className={cn(
                      "rounded-full px-3 py-1 text-xs font-medium",
                      featured ? "bg-white/10 text-white/80" : "bg-secondary text-muted-foreground"
                    )}
                  >
                    {product.status}
                  </span>
                </div>

                <div className="flex flex-col gap-3">
                  <h3 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
                    <a href={productUrls[id]} className="hover:underline underline-offset-4">
                      Callora {product.name}
                    </a>
                  </h3>
                  <p className={cn("text-lg font-medium", featured ? "text-white" : "text-foreground")}>
                    {product.tagline}
                  </p>
                  <p className={cn("leading-7", featured ? "text-white/65" : "text-muted-foreground")}>
                    {product.description}
                  </p>
                </div>

                <ul className="flex flex-col gap-3">
                  {product.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm leading-6">
                      <span
                        className={cn(
                          "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full",
                          featured ? "bg-white/15 text-white" : "bg-teal-soft text-teal-foreground"
                        )}
                      >
                        <Check className="size-3" strokeWidth={3} />
                      </span>
                      <span className={featured ? "text-white/85" : "text-foreground"}>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div
                  className={cn(
                    "mt-auto flex flex-col gap-5 border-t pt-6 sm:flex-row sm:items-center sm:justify-between",
                    featured ? "border-white/10" : "border-border"
                  )}
                >
                  <p className={cn("text-sm leading-6", featured ? "text-white/65" : "text-muted-foreground")}>
                    <span className={cn("font-medium", featured ? "text-white" : "text-foreground")}>
                      {s.idealForLabel}
                    </span>{" "}
                    {product.idealFor}
                  </p>
                  <LinkButton
                    href={productUrls[id]}
                    variant={featured ? "secondary" : "default"}
                    className="shrink-0 gap-1.5"
                  >
                    {s.discover} {product.name}
                    <ArrowUpRight className="size-4" />
                  </LinkButton>
                </div>
              </AnimateIn>
            )
          })}
        </div>
      </div>
    </section>
  )
}
