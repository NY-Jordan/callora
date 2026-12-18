import { productUrls, siteConfig } from "@/lib/site-config"
import { translations } from "@/lib/translations"

// JSON-LD builders. Each function returns a plain object matching a
// schema.org type actually represented on the page — nothing here should be
// rendered unless the corresponding content genuinely exists in the DOM.

// One stable @id per entity. The Voice and Message sites reference the same
// ORGANIZATION_ID so Google treats the three sites as one brand.
export const ORGANIZATION_ID = `${siteConfig.url}/#organization`
const WEBSITE_ID = `${siteConfig.url}/#website`

const products = [
  {
    id: "voice" as const,
    name: `${siteConfig.name} Voice AI`,
    description:
      "Assistant téléphonique IA qui répond aux appels de votre entreprise 24h/24, traite les demandes courantes, transfère les urgences et envoie un résumé de chaque appel.",
  },
  {
    id: "message" as const,
    name: `${siteConfig.name} Message AI`,
    description:
      "Assistant IA qui réunit Instagram, Facebook Messenger et WhatsApp dans une seule boîte de réception et prépare les réponses avec le ton de votre entreprise.",
  },
]

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: siteConfig.name,
    url: siteConfig.url,
    logo: {
      "@type": "ImageObject",
      url: `${siteConfig.url}/logo.png`,
      width: 564,
      height: 161,
    },
    email: siteConfig.contactEmail,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: siteConfig.contactEmail,
      availableLanguage: ["French", "English"],
    },
    description:
      "Callora conçoit des assistants IA qui répondent aux clients des entreprises au téléphone (Voice AI) et sur Instagram, Messenger et WhatsApp (Message AI).",
    brand: products.map((p) => ({ "@type": "Brand", name: p.name, url: productUrls[p.id] })),
  }
}

// name + alternateName drive the "site name" Google shows above the result.
export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: siteConfig.name,
    alternateName: ["Callora AI", "callora.agency"],
    url: siteConfig.url,
    inLanguage: siteConfig.defaultLocale,
    publisher: { "@id": ORGANIZATION_ID },
  }
}

// The two products, each linked to its own site. Pricing lives on those
// sites, so no Offer is declared here.
export function productsJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Solutions Callora",
    itemListElement: products.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "SoftwareApplication",
        "@id": `${productUrls[p.id]}/#software`,
        name: p.name,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        url: productUrls[p.id],
        description: p.description,
        publisher: { "@id": ORGANIZATION_ID },
      },
    })),
  }
}

// Main navigation, as rendered in the navbar. A hint for sitelinks.
export function siteNavigationJsonLd() {
  const items = [
    ...products.map((p) => ({ name: p.name, url: productUrls[p.id] })),
    { name: "Comment ça marche", url: `${siteConfig.url}/#how-it-works` },
    { name: "Nous contacter", url: `${siteConfig.url}/#contact` },
  ]
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((item, i) => ({
      "@type": "SiteNavigationElement",
      position: i + 1,
      name: item.name,
      url: item.url,
    })),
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
