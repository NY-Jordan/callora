import { productUrls, siteConfig } from "@/lib/site-config"
import { translations } from "@/lib/translations"

// JSON-LD builders. Each function returns a plain object matching a
// schema.org type actually represented on the page — nothing here should be
// rendered unless the corresponding content genuinely exists in the DOM.

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/logo.png`,
    description:
      "Callora builds AI assistants that answer businesses' phone calls (Voice AI) and messaging apps (Message AI) when their team is unavailable.",
  }
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    inLanguage: siteConfig.defaultLocale,
  }
}

// The two products, each linked to its own site. Pricing lives on those
// sites, so no Offer is declared here.
export function productsJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: [
      {
        "@type": "SoftwareApplication",
        name: `${siteConfig.name} Voice AI`,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        url: productUrls.voice,
        description:
          "AI phone receptionist that answers business calls 24/7, handles routine requests, transfers urgent calls and sends a summary of each call.",
      },
      {
        "@type": "SoftwareApplication",
        name: `${siteConfig.name} Message AI`,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        url: productUrls.message,
        description:
          "AI assistant that handles Instagram, Facebook Messenger and WhatsApp messages in one inbox and drafts replies in the business's tone.",
      },
    ].map((item, i) => ({ "@type": "ListItem", position: i + 1, item })),
  }
}

// Sourced from the actual French FAQ copy rendered on the page (default
// locale), so this stays truthful to what a crawler sees server-rendered.
export function faqJsonLd() {
  const items = translations[siteConfig.defaultLocale].faq.items
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  }
}
