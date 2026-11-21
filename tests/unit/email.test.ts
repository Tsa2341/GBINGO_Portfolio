import { beforeEach, describe, expect, it, vi } from "vitest";

const nodemailerAdapter = vi.fn((args: unknown) => ({ args }));
vi.mock("@payloadcms/email-nodemailer", () => ({ nodemailerAdapter }));

const { emailAdapter } = await import("@/lib/email");

describe("emailAdapter", () => {
  beforeEach(() => nodemailerAdapter.mockClear());

  it("returns no adapter when EMAIL_PROVIDER is empty", () => {
    expect(emailAdapter({})).toBeUndefined();
    expect(emailAdapter({ EMAIL_PROVIDER: "" })).toBeUndefined();
    expect(nodemailerAdapter).not.toHaveBeenCalled();
  });

  it("configures Mailjet SMTP with API key credentials", () => {
    emailAdapter({
      EMAIL_PROVIDER: "mailjet",
      MAILJET_API_KEY: "key",
      MAILJET_SECRET_KEY: "secret",
      EMAIL_FROM_ADDRESS: "quotes@example.test",
    });
    expect(nodemailerAdapter).toHaveBeenCalledWith({
      defaultFromAddress: "quotes@example.test",
      defaultFromName: "G.BINGO Ltd",
      transportOptions: { host: "in-v3.mailjet.com", port: 465, secure: true, auth: { user: "key", pass: "secret" } },
    });
  });

  it("requires a sender address for Mailjet", () => {
    expect(() => emailAdapter({ EMAIL_PROVIDER: "mailjet" })).toThrow("EMAIL_FROM_ADDRESS is required");
  });

  it("configures Gmail and defaults the sender to the Gmail account", () => {
    emailAdapter({ EMAIL_PROVIDER: "Gmail", GMAIL_USER: "team@gmail.com", GMAIL_APP_PASSWORD: "app-pass", EMAIL_FROM_NAME: "G.BINGO" });
    expect(nodemailerAdapter).toHaveBeenCalledWith({
      defaultFromAddress: "team@gmail.com",
      defaultFromName: "G.BINGO",
      transportOptions: { service: "gmail", auth: { user: "team@gmail.com", pass: "app-pass" } },
    });
  });

  it("rejects unknown providers", () => {
    expect(() => emailAdapter({ EMAIL_PROVIDER: "resend" })).toThrow('Unknown EMAIL_PROVIDER "resend"');
  });
});
