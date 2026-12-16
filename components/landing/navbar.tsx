"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowUpRight, ChevronDown, Menu, MessageCircle, Phone, X } from "lucide-react"
import { Menu as MenuPrimitive, MenuItem, MenuTrigger, Popover } from "react-aria-components"

import { Button, LinkButton } from "@/components/ui/button"
import { productUrls } from "@/lib/site-config"

import { LanguageSwitcher } from "./language-switcher"
import { useLanguage } from "./language-provider"

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [solutionsOpen, setSolutionsOpen] = useState(false)
  const { t } = useLanguage()

  const products = [
    { id: "voice", name: "Voice AI", tagline: t.nav.voiceTagline, href: productUrls.voice, icon: Phone },
    {
      id: "message",
      name: "Message AI",
      tagline: t.nav.messageTagline,
      href: productUrls.message,
      icon: MessageCircle,
    },
  ]

  // Absolute "/#…" anchors so links also work from secondary pages (legal, waitlist).
  const links = [
    { label: t.nav.howItWorks, href: "/#how-it-works" },
    { label: t.nav.industries, href: "/#secteurs" },
    { label: t.nav.faq, href: "/#faq" },
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-md">
      <div className="page-container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center">
          <Image src="/logo.png" alt="Callora" width={564} height={161} priority className="h-7 w-auto" />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <MenuTrigger>
            <Button
              variant="ghost"
              size="sm"
              className="gap-1 px-0 font-medium text-muted-foreground hover:bg-transparent hover:text-foreground aria-expanded:bg-transparent aria-expanded:text-foreground"
            >
              {t.nav.solutions}
              <ChevronDown className="size-3.5" />
            </Button>
            <Popover
              placement="bottom start"
              className="w-96 overflow-hidden rounded-xl border border-border bg-card p-1.5 shadow-lg outline-none data-[entering]:animate-in data-[entering]:fade-in data-[entering]:zoom-in-95 data-[exiting]:animate-out data-[exiting]:fade-out data-[exiting]:zoom-out-95"
            >
              <MenuPrimitive className="grid grid-cols-1 gap-0.5 outline-none">
                {products.map((product) => (
                  <MenuItem
                    key={product.id}
                    id={product.id}
                    href={product.href}
                    textValue={product.name}
                    className="group flex cursor-pointer items-start gap-3 rounded-lg p-3 outline-none data-[focused]:bg-secondary data-[hovered]:bg-secondary"
                  >
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-teal-soft text-teal-foreground">
                      <product.icon className="size-4" />
                    </span>
                    <span className="flex flex-col gap-0.5">
                      <span className="flex items-center gap-1 text-sm font-medium text-foreground">
                        Callora {product.name}
                        <ArrowUpRight className="size-3.5 text-muted-foreground" />
                      </span>
                      <span className="text-xs leading-5 text-muted-foreground">{product.tagline}</span>
                    </span>
                  </MenuItem>
                ))}
              </MenuPrimitive>
            </Popover>
          </MenuTrigger>

          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <LanguageSwitcher />
          <LinkButton href="/#contact" variant="default" size="sm">
            {t.nav.contact}
          </LinkButton>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-9 items-center justify-center rounded-lg text-foreground"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden border-t border-border/70 md:hidden"
          >
            <div className="page-container flex flex-col gap-1 py-4">
              <button
                type="button"
                onClick={() => setSolutionsOpen((v) => !v)}
                aria-expanded={solutionsOpen}
                className="flex items-center justify-between rounded-lg px-2 py-2.5 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground"
              >
                {t.nav.solutions}
                <ChevronDown className={`size-3.5 transition-transform ${solutionsOpen ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {solutionsOpen ? (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2, ease: "easeInOut" }}
                    className="overflow-hidden pl-2"
                  >
                    <div className="flex flex-col gap-1 py-1">
                      {products.map((product) => (
                        <a
                          key={product.id}
                          href={product.href}
                          onClick={() => setOpen(false)}
                          className="flex items-center gap-2.5 rounded-lg px-2 py-2 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground"
                        >
                          <product.icon className="size-4 text-teal-foreground" />
                          Callora {product.name}
                          <ArrowUpRight className="ml-auto size-3.5" />
                        </a>
                      ))}
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>

              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-2 py-2.5 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground"
                >
                  {link.label}
                </a>
              ))}

              <LinkButton href="/#contact" variant="default" size="sm" className="mt-2" onPress={() => setOpen(false)}>
                {t.nav.contact}
              </LinkButton>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
