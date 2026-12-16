import type { Locale } from "./translations"

// Copy and scripts for the animated simulations on the brand homepage.
// Every person, number and business below is fictional, and every block is
// labelled "Simulation" in the UI.

export type Channel = "phone" | "whatsapp" | "instagram" | "messenger"
export type Outcome = "done" | "transfer"

type FeedEvent = { channel: Channel; name: string; text: string; outcome: string; kind: Outcome }
type ChatScenario = {
  channel: Channel
  customer: string
  message: string
  intent: string
  reply: string
  result: string
  handoff: boolean
}
type DayEvent = { time: string; channel: Channel; label: string; situation: string; missed: boolean; handled: string }
type SectorExample = {
  id: string
  name: string
  call: { caller: string; reply: string; result: string }
  message: { channel: Channel; customer: string; reply: string; result: string }
}

const fr = {
  common: {
    simulation: "Simulation",
    channelNames: { phone: "Téléphone", whatsapp: "WhatsApp", instagram: "Instagram", messenger: "Messenger" },
  },
  console: {
    title: "Callora · en direct",
    handledToday: "traitées",
    statusNew: "Nouvelle demande",
    statusWorking: "Callora traite…",
    transferred: "Transféré à l'équipe",
    events: [
      { channel: "phone", name: "Marc D.", text: "Je voudrais déplacer mon rendez-vous de jeudi.", outcome: "RDV déplacé à vendredi 10h", kind: "done" },
      { channel: "whatsapp", name: "Awa K.", text: "Bonjour, vous livrez à domicile ?", outcome: "Réponse envoyée", kind: "done" },
      { channel: "instagram", name: "@lea.style", text: "Le modèle beige est dispo en 38 ?", outcome: "Réponse envoyée + lien produit", kind: "done" },
      { channel: "phone", name: "Numéro inconnu", text: "Fuite d'eau, quelqu'un peut passer en urgence ?", outcome: "Urgence transférée", kind: "transfer" },
      { channel: "messenger", name: "Julien R.", text: "Vous êtes ouverts samedi après-midi ?", outcome: "Réponse envoyée", kind: "done" },
      { channel: "phone", name: "Sophie M.", text: "Appel à 21h47, hors horaires.", outcome: "Message pris, rappel à 9h", kind: "done" },
    ] as FeedEvent[],
  },
  marquee: [
    "Appels entrants",
    "WhatsApp",
    "Instagram",
    "Messenger",
    "Hors horaires",
    "Week-ends",
    "Heures de pointe",
    "Prise de rendez-vous",
    "Transfert des urgences",
    "Résumé de chaque échange",
    "Questions fréquentes",
    "Votre ton de marque",
  ],
  voice: {
    eyebrow: "Voice AI en action",
    title: "Un appel à 21h47. Votre cabinet est fermé. Ora décroche.",
    description:
      "Suivez un appel du premier son de la sonnerie jusqu'au résumé reçu par votre équipe le lendemain matin.",
    steps: [
      { title: "Décroche à chaque appel", detail: "Le soir, le week-end, ou quand toutes les lignes sont occupées." },
      { title: "Comprend la demande", detail: "Rendez-vous, question, urgence : Ora identifie le motif de l'appel." },
      { title: "Agit pour vous", detail: "Propose un créneau, prend un message ou transfère à un humain." },
      { title: "Résume pour l'équipe", detail: "Motif, coordonnées et suite à donner, prêts dans votre tableau de bord." },
    ],
    cta: "Découvrir Voice AI",
    phone: {
      incoming: "Appel entrant",
      caller: "+33 6 •• •• •• 12",
      time: "21:47 · hors horaires",
      live: "Ora en ligne",
      speakerOra: "Ora",
      speakerCaller: "Appelant",
      lines: [
        { who: "ora", text: "Cabinet du Parc, bonsoir. Je suis Ora, l'assistante du cabinet. Comment puis-je vous aider ?" },
        { who: "caller", text: "Bonsoir, j'ai une dent qui me fait mal depuis hier, j'aimerais être vu rapidement." },
        { who: "ora", text: "Je comprends. Je peux vous proposer demain à 9h15. Est-ce que ça vous convient ?" },
      ],
      action: "Créneau réservé : demain 9h15",
      summaryTitle: "Résumé envoyé à l'équipe",
      summary: [
        { label: "Motif", value: "Douleur dentaire depuis 24h" },
        { label: "Action", value: "RDV demain 9h15" },
        { label: "Priorité", value: "Élevée" },
      ],
    },
  },
  message: {
    eyebrow: "Message AI en action",
    title: "Trois canaux, une seule boîte, des réponses en quelques secondes.",
    description:
      "Instagram, WhatsApp et Messenger arrivent au même endroit. Callora comprend l'intention et répond avec votre ton.",
    steps: [
      { title: "Reçoit chaque message", detail: "Instagram, WhatsApp et Messenger, dans une boîte unique." },
      { title: "Détecte l'intention", detail: "Disponibilité, prix, commande, réclamation : le contexte est clair." },
      { title: "Répond avec votre ton", detail: "Vos produits, vos horaires, votre façon de parler." },
      { title: "Vous passe la main", detail: "Une vente chaude ou un sujet sensible ? Votre équipe est alertée." },
    ],
    cta: "Découvrir Message AI",
    chat: {
      inbox: "Boîte unifiée",
      typing: "Callora écrit…",
      intentLabel: "Intention détectée",
      sent: "Envoyé",
    },
    scenarios: [
      {
        channel: "instagram",
        customer: "@lea.style",
        message: "Coucou ! La robe beige est encore dispo en 38 ? 😍",
        intent: "Disponibilité produit",
        reply: "Bonjour Léa ! Oui, il en reste 2 en taille 38 ✨ Je vous la mets de côté jusqu'à demain ?",
        result: "Vente probable · équipe notifiée",
        handoff: false,
      },
      {
        channel: "whatsapp",
        customer: "Awa K.",
        message: "Bonjour, vous livrez à Bonamoussadi ? Et c'est combien ?",
        intent: "Livraison et tarif",
        reply: "Bonjour Awa 👋 Oui, nous livrons à Bonamoussadi sous 24h, pour 1 500 FCFA. Souhaitez-vous passer commande ?",
        result: "Question résolue automatiquement",
        handoff: false,
      },
      {
        channel: "messenger",
        customer: "Julien R.",
        message: "Ma commande n'est toujours pas arrivée, c'est inadmissible.",
        intent: "Réclamation",
        reply: "Je suis désolé pour ce retard, Julien. Je transmets tout de suite votre dossier à un conseiller qui vous répond aujourd'hui.",
        result: "Sujet sensible · transféré à un humain",
        handoff: true,
      },
    ] as ChatScenario[],
  },
  day: {
    eyebrow: "Une journée type",
    title: "La même journée, avec et sans Callora.",
    description: "8 demandes reçues entre 8h et 22h. Regardez ce qu'elles deviennent.",
    without: "Sans Callora",
    with: "Avec Callora",
    missedLabel: "Sans réponse",
    answeredLabel: "Répondu par l'équipe",
    lostSummary: (n: number, total: number) => `${n} demandes sur ${total} restent sans réponse`,
    handledSummary: (total: number) => `${total} demandes sur ${total} ont une réponse`,
    simulatedDay: "Journée simulée",
    events: [
      { time: "08:12", channel: "phone", label: "Prise de rendez-vous", situation: "Avant l'ouverture", missed: true, handled: "RDV fixé" },
      { time: "09:40", channel: "whatsapp", label: "Question sur un prix", situation: "Équipe disponible", missed: false, handled: "Réponse envoyée" },
      { time: "11:05", channel: "phone", label: "Demande de devis", situation: "Équipe avec un client", missed: true, handled: "Message pris" },
      { time: "12:30", channel: "instagram", label: "Disponibilité produit", situation: "Pause déjeuner", missed: true, handled: "Réponse + lien" },
      { time: "14:15", channel: "phone", label: "Annulation", situation: "Équipe disponible", missed: false, handled: "Créneau libéré" },
      { time: "17:50", channel: "messenger", label: "Horaires du samedi", situation: "Équipe disponible", missed: false, handled: "Réponse envoyée" },
      { time: "19:20", channel: "phone", label: "Urgence", situation: "Après la fermeture", missed: true, handled: "Transférée" },
      { time: "21:47", channel: "whatsapp", label: "Nouvelle commande", situation: "Soirée", missed: true, handled: "Commande notée" },
    ] as DayEvent[],
  },
  flow: {
    eyebrow: "Sous le capot",
    title: "Tous vos canaux arrivent à Callora. Chaque demande repart avec une réponse.",
    hub: "Callora",
    hubSub: "comprend · répond · résume",
    outputs: ["Réponse au client", "Résumé à l'équipe", "Transfert si besoin"],
    outputsShort: ["Réponse", "Résumé", "Transfert"],
  },
  sectors: {
    eyebrow: "Secteurs",
    title: "Callora parle le langage de votre métier.",
    description: "Choisissez un secteur pour voir un exemple d'appel et de message traités.",
    callLabel: "Au téléphone",
    messageLabel: "Par message",
    more: "Et aussi : cliniques, cabinets d'avocats, services professionnels…",
    items: [
      {
        id: "dentistes",
        name: "Cabinets dentaires",
        call: { caller: "« J'ai très mal à une dent, vous avez de la place demain ? »", reply: "Créneau d'urgence proposé demain 9h15, confirmé par l'appelant.", result: "RDV urgent" },
        message: { channel: "whatsapp", customer: "« Vous prenez la mutuelle pour un détartrage ? »", reply: "Réponse avec les modalités de prise en charge et lien de RDV.", result: "Réponse envoyée" },
      },
      {
        id: "garages",
        name: "Garages",
        call: { caller: "« Ma voiture fait un bruit bizarre en freinant. »", reply: "Diagnostic noté, dépôt proposé jeudi 8h30.", result: "Dépôt planifié" },
        message: { channel: "messenger", customer: "« C'est combien une vidange pour une Clio ? »", reply: "Tarif indicatif donné, créneau proposé cette semaine.", result: "Devis envoyé" },
      },
      {
        id: "salons",
        name: "Salons de coiffure et beauté",
        call: { caller: "« Je voudrais une coloration samedi matin. »", reply: "Samedi complet, proposition vendredi 17h acceptée.", result: "RDV fixé" },
        message: { channel: "instagram", customer: "« Vous faites les tresses africaines ? »", reply: "Oui, avec les tarifs et des photos de réalisations.", result: "Réponse + photos" },
      },
      {
        id: "immobilier",
        name: "Agences immobilières",
        call: { caller: "« J'appelle pour l'appartement rue Victor-Hugo. »", reply: "Critères qualifiés, visite proposée mardi 18h.", result: "Visite planifiée" },
        message: { channel: "whatsapp", customer: "« Le T3 est toujours disponible ? »", reply: "Oui, avec les infos clés et les créneaux de visite.", result: "Lead qualifié" },
      },
      {
        id: "hotels",
        name: "Hôtels",
        call: { caller: "« Il vous reste une chambre double ce week-end ? »", reply: "Disponibilités et tarif donnés, demande de réservation transmise.", result: "Réservation" },
        message: { channel: "messenger", customer: "« Le petit-déjeuner est inclus ? »", reply: "Réponse selon le tarif choisi, avec horaires du service.", result: "Réponse envoyée" },
      },
      {
        id: "boutiques",
        name: "Boutiques et e-commerce",
        call: { caller: "« Je n'ai pas reçu ma commande. »", reply: "Numéro de commande relevé, dossier transmis au service client.", result: "Transféré" },
        message: { channel: "instagram", customer: "« Ce sac existe en noir ? »", reply: "Oui, lien direct vers le produit en noir.", result: "Vente probable" },
      },
    ] as SectorExample[],
  },
}

export type ShowcaseCopy = typeof fr

const en: ShowcaseCopy = {
  common: {
    simulation: "Simulation",
    channelNames: { phone: "Phone", whatsapp: "WhatsApp", instagram: "Instagram", messenger: "Messenger" },
  },
  console: {
    title: "Callora · live",
    handledToday: "handled",
    statusNew: "New request",
    statusWorking: "Callora is on it…",
    transferred: "Transferred to the team",
    events: [
      { channel: "phone", name: "Mark D.", text: "I'd like to move my Thursday appointment.", outcome: "Moved to Friday 10am", kind: "done" },
      { channel: "whatsapp", name: "Awa K.", text: "Hi, do you deliver?", outcome: "Reply sent", kind: "done" },
      { channel: "instagram", name: "@lea.style", text: "Is the beige one available in size 8?", outcome: "Reply sent + product link", kind: "done" },
      { channel: "phone", name: "Unknown number", text: "Water leak, can someone come urgently?", outcome: "Urgent call transferred", kind: "transfer" },
      { channel: "messenger", name: "Julian R.", text: "Are you open Saturday afternoon?", outcome: "Reply sent", kind: "done" },
      { channel: "phone", name: "Sophie M.", text: "Call at 9:47pm, after hours.", outcome: "Message taken, callback at 9am", kind: "done" },
    ],
  },
  marquee: [
    "Incoming calls",
    "WhatsApp",
    "Instagram",
    "Messenger",
    "After hours",
    "Weekends",
    "Peak times",
    "Appointment booking",
    "Urgent call transfer",
    "A summary of every exchange",
    "Frequent questions",
    "Your brand voice",
  ],
  voice: {
    eyebrow: "Voice AI in action",
    title: "A call at 9:47pm. Your practice is closed. Ora picks up.",
    description: "Follow a call from the first ring to the summary your team reads the next morning.",
    steps: [
      { title: "Picks up every call", detail: "Evenings, weekends, or when every line is busy." },
      { title: "Understands the request", detail: "Appointment, question, emergency: Ora identifies why they're calling." },
      { title: "Acts for you", detail: "Offers a slot, takes a message or transfers to a human." },
      { title: "Summarises for the team", detail: "Reason, contact details and next step, ready in your dashboard." },
    ],
    cta: "Discover Voice AI",
    phone: {
      incoming: "Incoming call",
      caller: "+44 7•• ••• ••12",
      time: "9:47pm · after hours",
      live: "Ora on the line",
      speakerOra: "Ora",
      speakerCaller: "Caller",
      lines: [
        { who: "ora", text: "Park Dental, good evening. I'm Ora, the practice assistant. How can I help?" },
        { who: "caller", text: "Hi, I've had a toothache since yesterday, I'd like to be seen quickly." },
        { who: "ora", text: "I understand. I can offer you tomorrow at 9:15am. Does that work for you?" },
      ],
      action: "Slot booked: tomorrow 9:15am",
      summaryTitle: "Summary sent to the team",
      summary: [
        { label: "Reason", value: "Toothache for 24h" },
        { label: "Action", value: "Appointment tomorrow 9:15am" },
        { label: "Priority", value: "High" },
      ],
    },
  },
  message: {
    eyebrow: "Message AI in action",
    title: "Three channels, one inbox, replies in seconds.",
    description:
      "Instagram, WhatsApp and Messenger land in one place. Callora understands the intent and replies in your tone.",
    steps: [
      { title: "Receives every message", detail: "Instagram, WhatsApp and Messenger in a single inbox." },
      { title: "Detects the intent", detail: "Availability, price, order, complaint: the context is clear." },
      { title: "Replies in your tone", detail: "Your products, your hours, your way of talking." },
      { title: "Hands over to you", detail: "A hot lead or a sensitive topic? Your team is alerted." },
    ],
    cta: "Discover Message AI",
    chat: {
      inbox: "Unified inbox",
      typing: "Callora is typing…",
      intentLabel: "Detected intent",
      sent: "Sent",
    },
    scenarios: [
      {
        channel: "instagram",
        customer: "@lea.style",
        message: "Hi! Is the beige dress still available in size 8? 😍",
        intent: "Product availability",
        reply: "Hi Lea! Yes, we have 2 left in size 8 ✨ Shall I put one aside for you until tomorrow?",
        result: "Likely sale · team notified",
        handoff: false,
      },
      {
        channel: "whatsapp",
        customer: "Awa K.",
        message: "Hello, do you deliver downtown? How much is it?",
        intent: "Delivery and price",
        reply: "Hi Awa 👋 Yes, we deliver downtown within 24h for a small fee. Would you like to place an order?",
        result: "Resolved automatically",
        handoff: false,
      },
      {
        channel: "messenger",
        customer: "Julian R.",
        message: "My order still hasn't arrived, this is unacceptable.",
        intent: "Complaint",
        reply: "I'm sorry about the delay, Julian. I'm passing your case to an advisor right now, who will get back to you today.",
        result: "Sensitive topic · handed to a human",
        handoff: true,
      },
    ],
  },
  day: {
    eyebrow: "A typical day",
    title: "The same day, with and without Callora.",
    description: "8 requests between 8am and 10pm. Watch what happens to them.",
    without: "Without Callora",
    with: "With Callora",
    missedLabel: "No answer",
    answeredLabel: "Answered by the team",
    lostSummary: (n: number, total: number) => `${n} of ${total} requests go unanswered`,
    handledSummary: (total: number) => `${total} of ${total} requests get an answer`,
    simulatedDay: "Simulated day",
    events: [
      { time: "08:12", channel: "phone", label: "Appointment request", situation: "Before opening", missed: true, handled: "Booked" },
      { time: "09:40", channel: "whatsapp", label: "Price question", situation: "Team available", missed: false, handled: "Reply sent" },
      { time: "11:05", channel: "phone", label: "Quote request", situation: "Team with a customer", missed: true, handled: "Message taken" },
      { time: "12:30", channel: "instagram", label: "Product availability", situation: "Lunch break", missed: true, handled: "Reply + link" },
      { time: "14:15", channel: "phone", label: "Cancellation", situation: "Team available", missed: false, handled: "Slot freed" },
      { time: "17:50", channel: "messenger", label: "Saturday hours", situation: "Team available", missed: false, handled: "Reply sent" },
      { time: "19:20", channel: "phone", label: "Emergency", situation: "After closing", missed: true, handled: "Transferred" },
      { time: "21:47", channel: "whatsapp", label: "New order", situation: "Evening", missed: true, handled: "Order noted" },
    ],
  },
  flow: {
    eyebrow: "Under the hood",
    title: "Every channel flows into Callora. Every request leaves with an answer.",
    hub: "Callora",
    hubSub: "understands · replies · summarises",
    outputs: ["Reply to the customer", "Summary to the team", "Handoff when needed"],
    outputsShort: ["Reply", "Summary", "Handoff"],
  },
  sectors: {
    eyebrow: "Industries",
    title: "Callora speaks your trade's language.",
    description: "Pick an industry to see an example call and message handled.",
    callLabel: "On the phone",
    messageLabel: "By message",
    more: "And also: clinics, law firms, professional services…",
    items: [
      {
        id: "dentistes",
        name: "Dental practices",
        call: { caller: "“My tooth really hurts, do you have room tomorrow?”", reply: "Emergency slot offered tomorrow 9:15am, confirmed by the caller.", result: "Urgent appointment" },
        message: { channel: "whatsapp", customer: "“Does my insurance cover a cleaning?”", reply: "Reply with coverage details and a booking link.", result: "Reply sent" },
      },
      {
        id: "garages",
        name: "Garages",
        call: { caller: "“My car makes a strange noise when braking.”", reply: "Issue noted, drop-off offered Thursday 8:30am.", result: "Drop-off booked" },
        message: { channel: "messenger", customer: "“How much is an oil change?”", reply: "Indicative price given, slot offered this week.", result: "Quote sent" },
      },
      {
        id: "salons",
        name: "Hair and beauty salons",
        call: { caller: "“I'd like a colour on Saturday morning.”", reply: "Saturday is full, Friday 5pm offered and accepted.", result: "Booked" },
        message: { channel: "instagram", customer: "“Do you do braids?”", reply: "Yes, with prices and photos of past work.", result: "Reply + photos" },
      },
      {
        id: "immobilier",
        name: "Real estate agencies",
        call: { caller: "“I'm calling about the flat on Victoria Street.”", reply: "Criteria qualified, viewing offered Tuesday 6pm.", result: "Viewing booked" },
        message: { channel: "whatsapp", customer: "“Is the 2-bed still available?”", reply: "Yes, with key details and viewing slots.", result: "Qualified lead" },
      },
      {
        id: "hotels",
        name: "Hotels",
        call: { caller: "“Do you have a double room this weekend?”", reply: "Availability and rate given, booking request passed on.", result: "Booking" },
        message: { channel: "messenger", customer: "“Is breakfast included?”", reply: "Answer based on the chosen rate, with service hours.", result: "Reply sent" },
      },
      {
        id: "boutiques",
        name: "Shops and e-commerce",
        call: { caller: "“I haven't received my order.”", reply: "Order number noted, case passed to customer service.", result: "Transferred" },
        message: { channel: "instagram", customer: "“Does this bag come in black?”", reply: "Yes, with a direct link to the black version.", result: "Likely sale" },
      },
    ],
  },
}

export const showcaseCopy: Record<Locale, ShowcaseCopy> = { fr, en }
