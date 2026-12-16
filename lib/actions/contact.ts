"use server"

import { Resend } from "resend"

export type ContactErrorCode =
  | "missingFields"
  | "invalidEmail"
  | "serverMisconfigured"
  | "sendFailed"

export type ContactState = {
  status: "idle" | "success" | "error"
  error?: ContactErrorCode
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const SERVICE_LABELS: Record<string, string> = {
  voice: "Voice AI",
  message: "Message AI",
  both: "Voice AI + Message AI",
  unsure: "Pas encore décidé",
}

export async function submitContact(
  _prevState: ContactState,
  formData: FormData
): Promise<ContactState> {
  const name = String(formData.get("name") ?? "").trim()
  const email = String(formData.get("email") ?? "").trim()
  const company = String(formData.get("company") ?? "").trim()
  const phone = String(formData.get("phone") ?? "").trim()
  const service = SERVICE_LABELS[String(formData.get("service") ?? "")] ?? SERVICE_LABELS.unsure
  const notes = String(formData.get("notes") ?? "").trim()

  if (!name || !email || !company) {
    return { status: "error", error: "missingFields" }
  }
  if (!EMAIL_PATTERN.test(email)) {
    return { status: "error", error: "invalidEmail" }
  }

  const apiKey = process.env.RESEND_API_KEY
  const toEmail = process.env.CONTACT_EMAIL_TO ?? "ynguetse@gmail.com"
  const fromEmail = process.env.CONTACT_EMAIL_FROM ?? "Callora <onboarding@resend.dev>"

  const details = [
    `Nom : ${name}`,
    `Email : ${email}`,
    `Entreprise : ${company}`,
    phone ? `Téléphone : ${phone}` : null,
    `Solution : ${service}`,
    notes ? `Besoin : ${notes}` : null,
  ]
    .filter(Boolean)
    .join("\n")

  if (!apiKey) {
    // Not fatal for local dev — log so the request isn't silently lost while
    // RESEND_API_KEY is unset, but surface a clear error to the visitor.
    console.error("[contact] RESEND_API_KEY is not set. Contact request was not emailed:\n" + details)
    return { status: "error", error: "serverMisconfigured" }
  }

  const resend = new Resend(apiKey)

  try {
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: toEmail,
      replyTo: email,
      subject: `Nouveau contact (${service}) — ${company}`,
      text: details,
    })
    if (error) {
      console.error("[contact] Resend returned an error:", error)
      return { status: "error", error: "sendFailed" }
    }
    return { status: "success" }
  } catch (error) {
    console.error("[contact] Failed to send contact email:", error)
    return { status: "error", error: "sendFailed" }
  }
}
