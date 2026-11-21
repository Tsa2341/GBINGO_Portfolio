"use server";

import { Resend } from "resend";
import { z } from "zod";

export type QuoteState = { status: "idle" | "success" | "error"; message?: string };

const schema = z.object({
  services: z.array(z.string()).min(1, "Pick at least one service."),
  details: z.string().trim().min(10, "Tell us a little more about what you need.").max(3000),
  name: z.string().trim().min(2, "Please enter your name.").max(120),
  organisation: z.string().trim().max(160).optional(),
  email: z.email("Please enter a valid email."),
  phone: z.string().trim().max(40).optional(),
});

export async function sendQuote(_: QuoteState, formData: FormData): Promise<QuoteState> {
  if (formData.get("company_website")) return { status: "success" };

  const parsed = schema.safeParse({
    services: formData.getAll("services"),
    details: formData.get("details"),
    name: formData.get("name"),
    organisation: formData.get("organisation") || undefined,
    email: formData.get("email"),
    phone: formData.get("phone") || undefined,
  });
  if (!parsed.success) return { status: "error", message: parsed.error.issues[0]?.message };

  const { RESEND_API_KEY, QUOTE_TO_EMAIL, QUOTE_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !QUOTE_TO_EMAIL) {
    return { status: "error", message: "Online requests are not available right now. Please call or WhatsApp us." };
  }

  const q = parsed.data;
  const { error } = await new Resend(RESEND_API_KEY).emails.send({
    from: QUOTE_FROM_EMAIL || "G.BINGO Website <onboarding@resend.dev>",
    to: QUOTE_TO_EMAIL,
    replyTo: q.email,
    subject: `Quote request — ${q.organisation || q.name}`,
    text: [
      `Services: ${q.services.join(", ")}`,
      `Name: ${q.name}`,
      `Organisation: ${q.organisation ?? "-"}`,
      `Email: ${q.email}`,
      `Phone: ${q.phone ?? "-"}`,
      "",
      q.details,
    ].join("\n"),
  });

  if (error) {
    console.error("Resend error", error);
    return { status: "error", message: "We couldn’t send your request. Please call or WhatsApp us." };
  }
  return { status: "success" };
}
