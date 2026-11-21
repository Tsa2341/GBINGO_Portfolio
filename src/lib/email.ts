import { nodemailerAdapter } from "@payloadcms/email-nodemailer";

type TransportOptions = NonNullable<NonNullable<Parameters<typeof nodemailerAdapter>[0]>["transportOptions"]>;
type Provider = { transport: TransportOptions; from?: string };
type Env = Record<string, string | undefined>;

const providers: Record<string, (env: Env) => Provider> = {
  mailjet: (env) => ({
    transport: {
      host: "in-v3.mailjet.com",
      port: 465,
      secure: true,
      auth: { user: env.MAILJET_API_KEY, pass: env.MAILJET_SECRET_KEY },
    },
  }),
  gmail: (env) => ({
    transport: { service: "gmail", auth: { user: env.GMAIL_USER, pass: env.GMAIL_APP_PASSWORD } },
    from: env.GMAIL_USER,
  }),
};

export function emailAdapter(env: Env = process.env) {
  const name = env.EMAIL_PROVIDER?.toLowerCase();
  if (!name) return undefined;

  const provider = providers[name];
  if (!provider) throw new Error(`Unknown EMAIL_PROVIDER "${name}". Use one of: ${Object.keys(providers).join(", ")}.`);

  const { transport, from } = provider(env);
  const fromAddress = env.EMAIL_FROM_ADDRESS || from;
  if (!fromAddress) throw new Error(`EMAIL_FROM_ADDRESS is required for EMAIL_PROVIDER=${name}.`);

  return nodemailerAdapter({
    defaultFromAddress: fromAddress,
    defaultFromName: env.EMAIL_FROM_NAME || "G.BINGO Ltd",
    transportOptions: transport,
  });
}
