import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const create = vi.fn();
const sendEmail = vi.fn();
vi.mock("payload", () => ({ getPayload: vi.fn(async () => ({ create, sendEmail })) }));
vi.mock("@payload-config", () => ({ default: {} }));

const { sendQuote } = await import("@/app/actions");

const idle = { status: "idle" as const };

function form(fields: Record<string, string | string[]>) {
  const fd = new FormData();
  for (const [k, v] of Object.entries(fields)) for (const item of [v].flat()) fd.append(k, item);
  return fd;
}

const valid = {
  services: ["Branding & Promotional Materials", "Other supplies"],
  details: "Three roll-up banners for an event on 5 December.",
  name: "Aline Uwase",
  organisation: "Example Bank",
  email: "aline@example.test",
  phone: "+250 700 000 000",
};

describe("sendQuote", () => {
  beforeEach(() => {
    create.mockReset().mockResolvedValue({ id: 1 });
    sendEmail.mockReset().mockResolvedValue(undefined);
  });

  afterEach(() => vi.unstubAllEnvs());

  it("saves a valid request as a new, unresolved quote request", async () => {
    const result = await sendQuote(idle, form(valid));
    expect(result).toEqual({ status: "success" });
    expect(create).toHaveBeenCalledWith({
      collection: "quote-requests",
      data: { ...valid, status: "new", resolved: false },
      overrideAccess: true,
    });
  });

  it.each([
    [{ services: [] }, "Pick at least one service."],
    [{ details: "short" }, "Tell us a little more about what you need."],
    [{ name: "A" }, "Please enter your name."],
    [{ email: "not-an-email" }, "Please enter a valid email."],
  ])("rejects invalid input %o", async (override, message) => {
    const result = await sendQuote(idle, form({ ...valid, ...override }));
    expect(result).toEqual({ status: "error", message });
    expect(create).not.toHaveBeenCalled();
  });

  it("shows a readable message when contact fields are missing from the submission", async () => {
    const fields: Partial<typeof valid> = { ...valid };
    delete fields.name;
    delete fields.email;
    const result = await sendQuote(idle, form(fields as Record<string, string | string[]>));
    expect(result).toEqual({ status: "error", message: "Please enter your name." });
    expect(create).not.toHaveBeenCalled();
  });

  it("silently accepts and drops bot submissions that fill the honeypot", async () => {
    const result = await sendQuote(idle, form({ ...valid, company_website: "https://spam.example" }));
    expect(result).toEqual({ status: "success" });
    expect(create).not.toHaveBeenCalled();
  });

  it("returns an error when saving fails", async () => {
    create.mockRejectedValue(new Error("db down"));
    vi.spyOn(console, "error").mockImplementation(() => {});
    const result = await sendQuote(idle, form(valid));
    expect(result.status).toBe("error");
    expect(sendEmail).not.toHaveBeenCalled();
  });

  it("does not email when no provider is configured", async () => {
    vi.stubEnv("EMAIL_PROVIDER", "");
    vi.stubEnv("QUOTE_TO_EMAIL", "sales@example.test");
    await sendQuote(idle, form(valid));
    expect(sendEmail).not.toHaveBeenCalled();
  });

  it("emails the sales inbox with the visitor as reply-to when configured", async () => {
    vi.stubEnv("EMAIL_PROVIDER", "gmail");
    vi.stubEnv("QUOTE_TO_EMAIL", "sales@example.test");
    await sendQuote(idle, form(valid));
    expect(sendEmail).toHaveBeenCalledWith(
      expect.objectContaining({
        to: "sales@example.test",
        replyTo: valid.email,
        subject: "Quote request — Example Bank",
        text: expect.stringContaining(valid.details),
      }),
    );
  });

  it("still reports success when the notification email fails", async () => {
    vi.stubEnv("EMAIL_PROVIDER", "gmail");
    vi.stubEnv("QUOTE_TO_EMAIL", "sales@example.test");
    sendEmail.mockRejectedValue(new Error("smtp down"));
    vi.spyOn(console, "error").mockImplementation(() => {});
    expect(await sendQuote(idle, form(valid))).toEqual({ status: "success" });
  });
});
