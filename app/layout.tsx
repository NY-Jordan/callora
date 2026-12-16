import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { LanguageProvider } from "@/components/landing/language-provider";
import { siteConfig } from "@/lib/site-config";
import { organizationJsonLd, websiteJsonLd } from "@/lib/structured-data";

const hankenGrotesk = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
});

const title = "Callora — Assistants IA pour vos appels et vos messages";
const description =
  "Callora conçoit des assistants IA qui répondent à vos clients au téléphone (Voice AI) et sur Instagram, Messenger et WhatsApp (Message AI), même quand votre équipe n'est pas disponible.";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: title, template: `%s — ${siteConfig.name}` },
  description,
  applicationName: siteConfig.name,
  keywords: [
    "assistant IA entreprise",
    "réceptionniste virtuelle",
    "assistant téléphonique IA",
    "standard téléphonique virtuel",
    "réponse automatique WhatsApp",
    "assistant Instagram Messenger",
    "relation client IA",
  ],
  // Canonical is set per page (app/page.tsx, sector and legal pages) so no
  // route silently inherits the homepage URL.
  formatDetection: { telephone: false, email: false, address: false },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: siteConfig.name,
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    site: siteConfig.social.twitter,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={cn("h-full", "antialiased", "font-sans", hankenGrotesk.variable)}>
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd()) }}
        />
        <LanguageProvider>
          {children}
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  );
}
