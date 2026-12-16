export type Locale = "fr" | "en"

// Brand-site copy. Product-specific copy lives in each product's own project
// (voice.callora.agency, message.callora.agency).
const fr = {
  nav: {
    solutions: "Solutions",
    howItWorks: "Comment ça marche",
    industries: "Secteurs",
    faq: "FAQ",
    contact: "Nous contacter",
    voiceTagline: "Votre réceptionniste téléphonique IA, 24h/24",
    messageTagline: "Vos messages Instagram, Messenger et WhatsApp, pris en charge",
  },
  hero: {
    eyebrow: "Voice AI · Message AI",
    headline: "Chaque appel et chaque message trouve sa réponse.",
    subhead:
      "Callora conçoit des assistants IA qui répondent à vos clients au téléphone et sur vos messageries, même quand votre équipe est occupée, fermée ou débordée.",
    ctaPrimary: "Découvrir nos solutions",
    ctaSecondary: "Nous contacter",
    badges: ["Aucun matériel à installer", "Adapté à votre activité", "Vous gardez le contrôle"],
    visual: {
      callLabel: "Appel entrant",
      callLine: "« Bonjour, avez-vous un créneau cette semaine ? »",
      callStatus: "Pris en charge par Voice AI",
      messageLabel: "Nouveau message",
      messageLine: "« Il est encore disponible en beige ? »",
      messageStatus: "Réponse préparée par Message AI",
      summary: "Résumé envoyé à votre équipe",
    },
  },
  solutions: {
    eyebrow: "Nos solutions",
    title: "Deux assistants, un même objectif : ne plus laisser un client sans réponse.",
    description:
      "Choisissez le canal qui compte le plus pour votre activité, ou combinez les deux.",
    discover: "Découvrir",
    idealForLabel: "Idéal si",
    voice: {
      name: "Voice AI",
      tagline: "La réceptionniste téléphonique qui ne rate aucun appel.",
      description:
        "Ora répond à vos appels 24h/24, comprend la demande, transfère les urgences et transmet un résumé clair à votre équipe.",
      features: [
        "Répond aux appels en dehors des horaires et aux heures de pointe",
        "Prend les messages et facilite la prise de rendez-vous",
        "Transfère vers un humain quand c'est nécessaire",
        "Un résumé de chaque appel dans votre tableau de bord",
      ],
      idealFor: "vos clients vous appellent et votre ligne sonne souvent dans le vide.",
      status: "Disponible",
    },
    message: {
      name: "Message AI",
      tagline: "L'assistant qui fait avancer vos conversations.",
      description:
        "Retrouvez Instagram, Messenger et WhatsApp au même endroit. Callora comprend chaque message et prépare la bonne réponse, avec votre ton.",
      features: [
        "Instagram, Facebook Messenger et WhatsApp dans une seule boîte",
        "Des réponses adaptées à vos produits, vos horaires et votre ton",
        "Automatise le répétitif, vous signale ce qui compte",
        "Vous reprenez la main à tout moment",
      ],
      idealFor: "vos clients vous écrivent et les messages s'accumulent sans réponse.",
      status: "Accès anticipé",
    },
  },
  problem: {
    eyebrow: "Le constat",
    title: "Vos clients vous contactent partout. Votre équipe ne peut pas être partout.",
    description:
      "Téléphone, Instagram, WhatsApp, Messenger : chaque demande sans réponse est une opportunité qui part ailleurs.",
    items: [
      {
        title: "Appels manqués",
        detail: "Votre équipe est déjà avec un client, ou l'entreprise est fermée. L'appelant ne rappellera pas toujours.",
      },
      {
        title: "Messages en attente",
        detail: "Une question sur un prix ou une disponibilité reste sans réponse pendant des heures, puis le client achète ailleurs.",
      },
      {
        title: "Questions répétitives",
        detail: "Horaires, tarifs, adresse : votre équipe répète les mêmes réponses au lieu de se concentrer sur l'essentiel.",
      },
    ],
  },
  howItWorks: {
    eyebrow: "Comment ça marche",
    title: "Une mise en place simple, quel que soit le canal.",
    steps: [
      {
        title: "Nous apprenons votre activité",
        detail: "Vos services, vos horaires, vos tarifs et votre façon de parler à vos clients.",
      },
      {
        title: "L'assistant répond à vos clients",
        detail: "Au téléphone ou par message, il comprend la demande et apporte la bonne réponse.",
      },
      {
        title: "Votre équipe garde la main",
        detail: "Résumés, demandes à traiter et transfert vers un humain quand c'est nécessaire.",
      },
    ],
  },
  industries: {
    eyebrow: "Secteurs",
    title: "Pensé pour les entreprises qui vivent de la relation client.",
    description: "Cabinets, commerces, agences, ateliers : Callora s'adapte à votre métier et à son vocabulaire.",
    items: [
      "Cabinets dentaires",
      "Cliniques et cabinets médicaux",
      "Salons de coiffure et beauté",
      "Garages",
      "Agences immobilières",
      "Cabinets d'avocats",
      "Hôtels",
      "Boutiques et e-commerce",
      "Services professionnels",
    ],
  },
  faq: {
    eyebrow: "FAQ",
    title: "Questions fréquentes",
    items: [
      {
        question: "Quelle est la différence entre Voice AI et Message AI ?",
        answer:
          "Voice AI répond aux appels téléphoniques de votre entreprise. Message AI prend en charge vos messages Instagram, Facebook Messenger et WhatsApp. Les deux reposent sur la même idée : répondre à vos clients même quand votre équipe n'est pas disponible.",
      },
      {
        question: "Puis-je utiliser les deux solutions ensemble ?",
        answer:
          "Oui. Chaque solution fonctionne seule, mais elles sont pensées pour se compléter si vos clients vous contactent à la fois par téléphone et par message.",
      },
      {
        question: "Est-ce que je garde le contrôle sur les réponses ?",
        answer:
          "Oui. Vous définissez ce que l'assistant peut traiter seul et ce qui doit être transmis à votre équipe. Vous pouvez reprendre la main à tout moment.",
      },
      {
        question: "Faut-il installer du matériel ou changer de numéro ?",
        answer:
          "Non. Aucun matériel n'est nécessaire, et la mise en place se fait avec vos outils actuels.",
      },
      {
        question: "Où sont les tarifs ?",
        answer:
          "Chaque solution a sa propre page de tarifs. Ouvrez Voice AI ou Message AI pour voir les offres détaillées, ou contactez-nous pour une recommandation.",
      },
    ],
  },
  finalCta: {
    title: "Ne laissez plus un client sans réponse.",
    subhead: "Dites-nous comment vos clients vous contactent, nous vous conseillons la bonne solution.",
    cta: "Nous contacter",
  },
  contact: {
    eyebrow: "Contact",
    title: "Parlons de votre activité.",
    description: "Laissez-nous vos coordonnées, nous vous recontactons sous 24h ouvrées.",
    labels: {
      name: "Nom complet",
      email: "Email professionnel",
      company: "Nom de l'entreprise",
      phone: "Téléphone (optionnel)",
      service: "Solution qui vous intéresse",
      notes: "Votre besoin en quelques mots (optionnel)",
    },
    serviceOptions: {
      voice: "Voice AI : appels téléphoniques",
      message: "Message AI : Instagram, Messenger, WhatsApp",
      both: "Les deux",
      unsure: "Je ne sais pas encore",
    },
    submit: "Envoyer",
    submitting: "Envoi en cours…",
    successTitle: "Message envoyé !",
    successBody: "Merci ! Nous vous recontactons sous 24h ouvrées.",
    errors: {
      missingFields: "Merci de remplir les champs obligatoires.",
      invalidEmail: "Merci d'indiquer une adresse email valide.",
      serverMisconfigured:
        "Le service d'envoi n'est pas configuré pour le moment. Écrivez-nous directement par email.",
      sendFailed: "Une erreur est survenue. Merci de réessayer ou de nous écrire directement.",
    },
  },
  footer: {
    tagline: "Callora conçoit des assistants IA pour que chaque appel et chaque message trouve sa réponse.",
    solutionsTitle: "Solutions",
    companyTitle: "Callora",
    copyright: "© 2026 Callora. Tous droits réservés.",
    terms: "CGU",
    privacy: "Politique de confidentialité",
  },
}

export type Translations = typeof fr

const en: Translations = {
  nav: {
    solutions: "Solutions",
    howItWorks: "How it works",
    industries: "Industries",
    faq: "FAQ",
    contact: "Contact us",
    voiceTagline: "Your AI phone receptionist, 24/7",
    messageTagline: "Your Instagram, Messenger and WhatsApp messages, handled",
  },
  hero: {
    eyebrow: "Voice AI · Message AI",
    headline: "Every call and every message gets an answer.",
    subhead:
      "Callora builds AI assistants that answer your customers on the phone and in your messaging apps, even when your team is busy, closed or overwhelmed.",
    ctaPrimary: "Explore our solutions",
    ctaSecondary: "Contact us",
    badges: ["No hardware to install", "Tailored to your business", "You stay in control"],
    visual: {
      callLabel: "Incoming call",
      callLine: "“Hi, do you have any availability this week?”",
      callStatus: "Handled by Voice AI",
      messageLabel: "New message",
      messageLine: "“Is it still available in beige?”",
      messageStatus: "Reply drafted by Message AI",
      summary: "Summary sent to your team",
    },
  },
  solutions: {
    eyebrow: "Our solutions",
    title: "Two assistants, one goal: no customer left without an answer.",
    description: "Pick the channel that matters most to your business, or combine both.",
    discover: "Discover",
    idealForLabel: "Ideal if",
    voice: {
      name: "Voice AI",
      tagline: "The phone receptionist that never misses a call.",
      description:
        "Ora answers your calls 24/7, understands the request, transfers urgent cases and sends a clear summary to your team.",
      features: [
        "Answers calls after hours and at peak times",
        "Takes messages and helps book appointments",
        "Transfers to a human when needed",
        "A summary of every call in your dashboard",
      ],
      idealFor: "your customers call you and your phone often rings unanswered.",
      status: "Available",
    },
    message: {
      name: "Message AI",
      tagline: "The assistant that keeps your conversations moving.",
      description:
        "Instagram, Messenger and WhatsApp in one place. Callora understands every message and drafts the right reply, in your tone.",
      features: [
        "Instagram, Facebook Messenger and WhatsApp in one inbox",
        "Replies tailored to your products, hours and tone",
        "Automates the repetitive, flags what matters",
        "Take back control at any time",
      ],
      idealFor: "your customers message you and replies pile up.",
      status: "Early access",
    },
  },
  problem: {
    eyebrow: "The problem",
    title: "Your customers reach you everywhere. Your team can't be everywhere.",
    description:
      "Phone, Instagram, WhatsApp, Messenger: every unanswered request is an opportunity going elsewhere.",
    items: [
      {
        title: "Missed calls",
        detail: "Your team is already with a customer, or you're closed. Callers don't always call back.",
      },
      {
        title: "Messages left waiting",
        detail: "A question about a price or availability sits for hours, then the customer buys elsewhere.",
      },
      {
        title: "Repetitive questions",
        detail: "Hours, prices, address: your team repeats the same answers instead of focusing on what matters.",
      },
    ],
  },
  howItWorks: {
    eyebrow: "How it works",
    title: "A simple setup, whatever the channel.",
    steps: [
      {
        title: "We learn your business",
        detail: "Your services, hours, prices and the way you talk to your customers.",
      },
      {
        title: "The assistant answers your customers",
        detail: "On the phone or by message, it understands the request and gives the right answer.",
      },
      {
        title: "Your team stays in control",
        detail: "Summaries, requests to follow up and handoff to a human when needed.",
      },
    ],
  },
  industries: {
    eyebrow: "Industries",
    title: "Built for businesses that live on customer relationships.",
    description: "Practices, shops, agencies, workshops: Callora adapts to your trade and its vocabulary.",
    items: [
      "Dental practices",
      "Clinics and medical practices",
      "Hair and beauty salons",
      "Garages",
      "Real estate agencies",
      "Law firms",
      "Hotels",
      "Shops and e-commerce",
      "Professional services",
    ],
  },
  faq: {
    eyebrow: "FAQ",
    title: "Frequently asked questions",
    items: [
      {
        question: "What's the difference between Voice AI and Message AI?",
        answer:
          "Voice AI answers your business phone calls. Message AI handles your Instagram, Facebook Messenger and WhatsApp messages. Both share the same idea: answering your customers even when your team isn't available.",
      },
      {
        question: "Can I use both solutions together?",
        answer:
          "Yes. Each solution works on its own, and they're designed to complement each other if your customers reach you by phone and by message.",
      },
      {
        question: "Do I stay in control of the replies?",
        answer:
          "Yes. You decide what the assistant handles on its own and what goes to your team. You can take over at any time.",
      },
      {
        question: "Do I need hardware or a new phone number?",
        answer: "No. No hardware is required, and setup works with the tools you already use.",
      },
      {
        question: "Where can I find pricing?",
        answer:
          "Each solution has its own pricing page. Open Voice AI or Message AI to see detailed plans, or contact us for a recommendation.",
      },
    ],
  },
  finalCta: {
    title: "Never leave a customer without an answer again.",
    subhead: "Tell us how your customers reach you, and we'll recommend the right solution.",
    cta: "Contact us",
  },
  contact: {
    eyebrow: "Contact",
    title: "Let's talk about your business.",
    description: "Leave your details and we'll get back to you within one business day.",
    labels: {
      name: "Full name",
      email: "Work email",
      company: "Company name",
      phone: "Phone (optional)",
      service: "Solution you're interested in",
      notes: "Your needs in a few words (optional)",
    },
    serviceOptions: {
      voice: "Voice AI: phone calls",
      message: "Message AI: Instagram, Messenger, WhatsApp",
      both: "Both",
      unsure: "Not sure yet",
    },
    submit: "Send",
    submitting: "Sending…",
    successTitle: "Message sent!",
    successBody: "Thank you! We'll get back to you within one business day.",
    errors: {
      missingFields: "Please fill in the required fields.",
      invalidEmail: "Please enter a valid email address.",
      serverMisconfigured: "The sending service isn't configured right now. Please email us directly.",
      sendFailed: "Something went wrong. Please try again or email us directly.",
    },
  },
  footer: {
    tagline: "Callora builds AI assistants so every call and every message gets an answer.",
    solutionsTitle: "Solutions",
    companyTitle: "Callora",
    copyright: "© 2026 Callora. All rights reserved.",
    terms: "Terms",
    privacy: "Privacy policy",
  },
}

export const translations: Record<Locale, Translations> = { fr, en }

export const defaultLocale: Locale = "fr"
