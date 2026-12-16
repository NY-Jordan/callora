"use client"

import Image from "next/image"
import Link from "next/link"

import { productUrls, siteConfig } from "@/lib/site-config"

import { useLanguage } from "./language-provider"

const linkClass = "text-sm text-muted-foreground transition-colors hover:text-foreground"

export function Footer() {
  const { t } = useLanguage()

  const columns = [
    {
      title: t.footer.solutionsTitle,
      links: [
        { label: "Callora Voice AI", href: productUrls.voice },
        { label: "Callora Message AI", href: productUrls.message },
      ],
    },
    {
      title: t.footer.companyTitle,
      links: [
        { label: t.nav.howItWorks, href: "/#how-it-works" },
        { label: t.nav.industries, href: "/#secteurs" },
        { label: t.nav.faq, href: "/#faq" },
        { label: t.nav.contact, href: "/#contact" },
      ],
    },
  ]

  return (
    <footer className="border-t border-border/70 py-14">
      <div className="page-container flex flex-col gap-10">
        <div className="flex flex-col justify-between gap-10 sm:flex-row">
          <div className="flex max-w-xs flex-col gap-3">
            <Link href="/" className="flex items-center">
              <Image src="/logo.png" alt="Callora" width={564} height={161} className="h-7 w-auto" />
            </Link>
            <p className="text-sm leading-6 text-muted-foreground">{t.footer.tagline}</p>
            <a href={`mailto:${siteConfig.contactEmail}`} className={linkClass}>
              {siteConfig.contactEmail}
            </a>
          </div>

          <div className="flex gap-16">
            {columns.map((column) => (
              <div key={column.title} className="flex flex-col gap-3">
                <p className="text-sm font-medium text-foreground">{column.title}</p>
                <ul className="flex flex-col gap-2.5">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <a href={link.href} className={linkClass}>
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-border/70 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>{t.footer.copyright}</p>
          <div className="flex items-center gap-4">
            <a href="/conditions-generales-utilisation" className="transition-colors hover:text-foreground">
              {t.footer.terms}
            </a>
            <a href="/politique-de-confidentialite" className="transition-colors hover:text-foreground">
              {t.footer.privacy}
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
