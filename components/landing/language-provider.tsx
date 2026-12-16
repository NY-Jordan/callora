"use client"

import { createContext, useContext, useEffect, useMemo, useState } from "react"

import { defaultLocale, translations, type Locale, type Translations } from "@/lib/translations"

type LanguageContextValue = {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: Translations
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

const STORAGE_KEY = "callora-locale"

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(defaultLocale)

  useEffect(() => {
    const restore = setTimeout(() => {
      const stored = window.localStorage.getItem(STORAGE_KEY)
      if (stored === "fr" || stored === "en") setLocaleState(stored)
    }, 0)
    return () => clearTimeout(restore)
  }, [])

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  const setLocale = (next: Locale) => {
    setLocaleState(next)
    window.localStorage.setItem(STORAGE_KEY, next)
  }

  const value = useMemo(() => ({ locale, setLocale, t: translations[locale] }), [locale])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error("useLanguage must be used within a LanguageProvider")
  return ctx
}

// Picks the current locale's entry from a component-local copy object.
export function useCopy<T>(copy: Record<Locale, T>) {
  return copy[useLanguage().locale]
}
