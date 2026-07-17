import { NextResponse } from "next/server"
import { z } from "zod"
import { profile } from "@/lib/portfolio-data"

const contactSchema = z.object({
  name: z.string().min(1, "Name is required").max(120),
  email: z.string().email("A valid email is required").max(200),
  message: z.string().min(1, "Message is required").max(5000),
})

export async function POST(req: Request) {
  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 })
  }

  const parsed = contactSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid input." }, { status: 400 })
  }

  const { name, email, message } = parsed.data
  const apiKey = process.env.RESEND_API_KEY

  // Graceful fallback: without an email provider key the app still works.
  if (!apiKey) {
    console.log("[v0] Contact submission (email provider not configured):", { name, email, message })
    return NextResponse.json({
      ok: true,
      delivered: false,
      note: "Message received. Configure RESEND_API_KEY to enable email delivery.",
    })
  }

  try {
    const { Resend } = await import("resend")
    const resend = new Resend(apiKey)

    const to = process.env.CONTACT_TO_EMAIL ?? profile.email
    const from = process.env.CONTACT_FROM_EMAIL ?? "Portfolio Contact <onboarding@resend.dev>"

    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `New portfolio message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    })

    if (error) {
      console.log("[v0] Resend error:", error)
      return NextResponse.json({ error: "Failed to send message. Please try again later." }, { status: 502 })
    }

    return NextResponse.json({ ok: true, delivered: true })
  } catch (err) {
    console.log("[v0] Contact route error:", err)
    return NextResponse.json({ error: "Something went wrong. Please try again later." }, { status: 500 })
  }
}
