import type { Metadata } from "next"

import { ContactForm } from "@/components/landing/contact-form"
import { Faq } from "@/components/landing/faq"
import { FinalCta } from "@/components/landing/final-cta"
import { Footer } from "@/components/landing/footer"
import { Hero } from "@/components/landing/hero"
import { HowItWorks } from "@/components/landing/how-it-works"
import { IndustriesSection } from "@/components/landing/industries-section"
import { Navbar } from "@/components/landing/navbar"
import { ChannelsMarquee } from "@/components/landing/sim/channels-marquee"
import { DayTimeline } from "@/components/landing/sim/day-timeline"
import { MessageShowcase } from "@/components/landing/sim/message-showcase"
import { VoiceShowcase } from "@/components/landing/sim/voice-showcase"
import { Solutions } from "@/components/landing/solutions"
import { faqJsonLd, productsJsonLd, siteNavigationJsonLd } from "@/lib/structured-data"

export const metadata: Metadata = {
  alternates: { canonical: "/" },
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productsJsonLd()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(siteNavigationJsonLd()) }}
      />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ChannelsMarquee />
        <Solutions />
        <VoiceShowcase />
        <MessageShowcase />
        <DayTimeline />
        <HowItWorks />
        <IndustriesSection />
        <Faq />
        <FinalCta />
        <ContactForm />
      </main>
      <Footer />
    </>
  )
}
