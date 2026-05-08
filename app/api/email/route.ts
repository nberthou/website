import { type NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import Mail from "nodemailer/lib/mailer";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.email().trim().max(254),
  subject: z.string().trim().min(1).max(200),
  message: z.string().trim().min(1).max(5000),
});

/** Supprime les séquences CRLF pour prévenir l'injection de headers email. */
function sanitizeHeader(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Requête invalide." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { message: "Données invalides." },
      { status: 400 },
    );
  }

  const { name, email, subject, message } = parsed.data;
  const safeName = sanitizeHeader(name);
  const safeEmail = sanitizeHeader(email);
  const safeSubject = sanitizeHeader(subject);

  const transport = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.NODEMAILER_EMAIL,
      pass: process.env.NODEMAILER_PASSWORD,
    },
  });

  const mailOptions: Mail.Options = {
    from: process.env.NODEMAILER_EMAIL,
    replyTo: `${safeName} <${safeEmail}>`,
    to: process.env.RECEIVER_EMAIL,
    subject: `Nouveau message de ${safeName} - ${safeSubject}`,
    text: `Vous avez reçu un nouveau message de ${safeName} (${safeEmail}):\n\n${message}`,
  };

  try {
    await new Promise<void>((resolve, reject) => {
      transport.sendMail(mailOptions, (err) => {
        if (err) reject(err);
        else resolve();
      });
    });
    return NextResponse.json(
      { message: "Email envoyé avec succès" },
      { status: 200 },
    );
  } catch {
    return NextResponse.json(
      { message: "Erreur lors de l'envoi de l'email." },
      { status: 500 },
    );
  }
}
