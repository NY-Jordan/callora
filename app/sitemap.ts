import type { MetadataRoute } from "next"

import { absoluteUrl } from "@/lib/site-config"

// Product pages live on their own subdomains and sitemaps
// (voice.callora.agency, message.callora.agency). The waitlist page is
// noindex, so it stays out of the sitemap.
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  return [
    { url: absoluteUrl("/"), lastModified, changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/conditions-generales-utilisation"), lastModified, changeFrequency: "yearly", priority: 0.2 },
    { url: absoluteUrl("/politique-de-confidentialite"), lastModified, changeFrequency: "yearly", priority: 0.2 },
  ]
}
