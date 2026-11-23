"use server";

import { getPayload, type Payload } from "payload";
import config from "@payload-config";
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

type Quote = z.infer<typeof schema>;

async function notify(payload: Payload, q: Quote) {
  const { EMAIL_PROVIDER, QUOTE_TO_EMAIL } = process.env;
  if (!EMAIL_PROVIDER || !QUOTE_TO_EMAIL) return;

  try {
    await payload.sendEmail({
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
  } catch (error) {
    console.error("Quote email failed", error);
  }
}

export async function sendQuote(_: QuoteState, formData: FormData): Promise<QuoteState> {
  if (formData.get("company_website")) return { status: "success" };

  const text = (key: string) => String(formData.get(key) ?? "");
  const parsed = schema.safeParse({
    services: formData.getAll("services"),
    details: text("details"),
    name: text("name"),
    organisation: text("organisation") || undefined,
    email: text("email"),
    phone: text("phone") || undefined,
  });
  if (!parsed.success) return { status: "error", message: parsed.error.issues[0]?.message };

  let payload: Payload;
  try {
    payload = await getPayload({ config });
    await payload.create({
      collection: "quote-requests",
      data: { ...parsed.data, status: "new", resolved: false },
      overrideAccess: true,
    });
  } catch (error) {
    console.error("Saving quote request failed", error);
    return { status: "error", message: "We couldn’t send your request. Please call or WhatsApp us." };
  }

  await notify(payload, parsed.data);
  return { status: "success" };
}
