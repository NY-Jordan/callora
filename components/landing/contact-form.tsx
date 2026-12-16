"use client"

import { useActionState } from "react"
import { CheckCircle2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { submitContact, type ContactState } from "@/lib/actions/contact"
import { siteConfig } from "@/lib/site-config"

import { AnimateIn } from "./animate-in"
import { useLanguage } from "./language-provider"
import { SectionHeading } from "./section-heading"

const initialState: ContactState = { status: "idle" }

const fieldClass =
  "w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-ring focus:ring-3 focus:ring-ring/20"

export function ContactForm() {
  const { t } = useLanguage()
  const [state, formAction, pending] = useActionState(submitContact, initialState)
  const c = t.contact

  return (
    <section id="contact" className="scroll-mt-16 border-t border-border/70 py-24 sm:py-28">
      <div className="page-container flex flex-col items-center gap-14">
        <SectionHeading eyebrow={c.eyebrow} title={c.title} description={c.description} />

        <AnimateIn className="w-full max-w-xl rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
          {state.status === "success" ? (
            <div className="flex flex-col items-center gap-3 py-8 text-center">
              <span className="flex size-12 items-center justify-center rounded-full bg-success-soft text-success">
                <CheckCircle2 className="size-6" />
              </span>
              <p className="font-heading text-lg font-semibold text-foreground">{c.successTitle}</p>
              <p className="max-w-sm text-sm text-muted-foreground">{c.successBody}</p>
            </div>
          ) : (
            <form action={formAction} className="flex flex-col gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5 text-sm">
                  <span className="font-medium text-foreground">{c.labels.name}</span>
                  <input name="name" type="text" required autoComplete="name" className={fieldClass} />
                </label>
                <label className="flex flex-col gap-1.5 text-sm">
                  <span className="font-medium text-foreground">{c.labels.email}</span>
                  <input name="email" type="email" required autoComplete="email" className={fieldClass} />
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5 text-sm">
                  <span className="font-medium text-foreground">{c.labels.company}</span>
                  <input name="company" type="text" required autoComplete="organization" className={fieldClass} />
                </label>
                <label className="flex flex-col gap-1.5 text-sm">
                  <span className="font-medium text-foreground">{c.labels.phone}</span>
                  <input name="phone" type="tel" autoComplete="tel" className={fieldClass} />
                </label>
              </div>

              <label className="flex flex-col gap-1.5 text-sm">
                <span className="font-medium text-foreground">{c.labels.service}</span>
                <select name="service" defaultValue="unsure" className={fieldClass}>
                  {Object.entries(c.serviceOptions).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5 text-sm">
                <span className="font-medium text-foreground">{c.labels.notes}</span>
                <textarea name="notes" rows={3} className={fieldClass} />
              </label>

              {state.status === "error" ? (
                <p className="text-sm text-danger" role="alert">
                  {c.errors[state.error ?? "sendFailed"]}{" "}
                  <a href={`mailto:${siteConfig.contactEmail}`} className="underline">
                    {siteConfig.contactEmail}
                  </a>
                </p>
              ) : null}

              <Button type="submit" size="lg" isPending={pending} className="mt-1 w-full">
                {pending ? c.submitting : c.submit}
              </Button>
            </form>
          )}
        </AnimateIn>
      </div>
    </section>
  )
}
