import { NextResponse } from "next/server";
import { Resend } from "resend";
import { profile } from "@/data/profile";
import { validateContact, type ContactInput } from "@/lib/contact";

const asString = (v: unknown) => (typeof v === "string" ? v : "");

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const input: ContactInput = {
    name: asString(body.name),
    email: asString(body.email),
    subject: asString(body.subject),
    message: asString(body.message),
    website: asString(body.website),
  };

  // Honeypot filled: pretend success so bots learn nothing.
  if (input.website) return NextResponse.json({ ok: true });

  const errors = validateContact(input);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ error: "Please fix the highlighted fields.", errors }, { status: 422 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    return NextResponse.json(
      {
        error: `The contact form isn't set up yet. Please email me directly at ${profile.email}.`,
      },
      { status: 503 },
    );
  }

  const from = process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";
  const name = input.name.trim();
  const email = input.email.trim();
  const subject = input.subject.trim();
  const message = input.message.trim();

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `[Portfolio] ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
    });
    if (error) throw new Error(error.message);
  } catch (err) {
    console.error("Contact form send failed:", err);
    return NextResponse.json(
      { error: `Sorry, the message could not be sent. Please email me at ${profile.email}.` },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
