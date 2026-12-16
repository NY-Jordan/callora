// Central place for site-wide constants used by metadata, sitemap, robots,
// and structured data. Update NEXT_PUBLIC_SITE_URL (env) once the production
// domain is confirmed — everything below derives from it.
export const siteConfig = {
  name: "Callora",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://callora.agency",
  defaultLocale: "fr" as const,
  locales: ["fr", "en"] as const,
  contactEmail: "contact@callora.agency",
  social: {
    twitter: "@callora_ai",
  },
}

export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.url).toString()
}

// Each product lives on its own subdomain and its own Next.js project.
// This site is the brand umbrella that presents and links to both.
export const productUrls = {
  voice: process.env.NEXT_PUBLIC_VOICE_URL ?? "https://voice.callora.agency",
  message: process.env.NEXT_PUBLIC_MESSAGE_URL ?? "https://message.callora.agency",
} as const

export type ProductId = keyof typeof productUrls

// The Message AI site links here for its waitlist, so this route must stay.
export const CALLORA_MSG_WAITLIST_HREF = "/callora-msg/liste-attente"
