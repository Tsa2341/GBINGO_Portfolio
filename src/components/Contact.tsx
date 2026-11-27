import type { Service, Settings } from "@/lib/types";
import { QuoteForm } from "./QuoteForm";
import { Logo } from "./Logo";
import { CookieSettingsButton } from "./CookieSettingsButton";

type IconKind = "phone" | "whatsapp" | "mail" | "pin";

function TileIcon({ kind, accent = false }: { kind: IconKind; accent?: boolean }) {
  const paths: Record<IconKind, string> = {
    phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2",
    whatsapp: "M3 21l1.6-5.2A8.5 8.5 0 1 1 8 19.6L3 21M9 8.5c0 3.5 3 6.5 6.5 6.5l1.2-1.6-2.2-1.2-1 .9a5 5 0 0 1-2.6-2.6l.9-1-1.2-2.2L9 8.5",
    mail: "M3 6h18v12H3zM3 7l9 6 9-6",
    pin: "M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5",
  };
  return (
    <span
      aria-hidden
      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${accent ? "bg-[#25D366]/15 text-[#25D366]" : "bg-gold/10 text-gold"}`}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d={paths[kind]} />
      </svg>
    </span>
  );
}

function ContactTile({
  href,
  label,
  value,
  icon,
  external = false,
  accent = false,
  wide = false,
}: {
  href: string;
  label: string;
  value: string;
  icon: IconKind;
  external?: boolean;
  accent?: boolean;
  wide?: boolean;
}) {
  return (
    <li className={wide ? "sm:col-span-2" : undefined}>
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className={`group flex h-full items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition duration-300 hover:-translate-y-0.5 hover:bg-white/[0.06] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
          accent ? "hover:border-[#25D366]/60" : "hover:border-gold/50"
        }`}
      >
        <TileIcon kind={icon} accent={accent} />
        <span className="min-w-0 flex-1">
          <span className="block text-xs uppercase tracking-[0.2em] text-white/55">{label}</span>
          <span className={`mt-1 block font-display text-white ${wide ? "break-all text-lg" : "whitespace-nowrap text-base"}`}>{value}</span>
        </span>
        <span aria-hidden className={`${wide ? "" : "hidden"} text-white/40 transition-transform group-hover:translate-x-1 group-hover:text-white`}>
          →
        </span>
        {external && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    </li>
  );
}

export function Contact({ settings, services }: { settings: Settings; services: Service[] }) {
  const wa = `https://wa.me/${settings.whatsapp}?text=${encodeURIComponent("Hello G.BINGO, I would like a quote.")}`;

  return (
    <div className="grain relative overflow-hidden bg-navy-deep text-white">
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="mx-auto grid max-w-7xl scroll-mt-18 items-start gap-14 px-5 py-28 md:px-8 md:py-36 lg:grid-cols-[1fr_1.15fr] lg:gap-20"
      >
        <div className="lg:sticky lg:top-28">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">Get in touch</p>
          <h2 id="contact-heading" className="mt-6 font-display text-[clamp(2.5rem,4.6vw,4.25rem)] font-semibold leading-[1] tracking-tight">
            Let’s supply your next <span className="text-gold">order.</span>
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-white/70">
            Tell us what you need and we’ll send a quote within one business day — or reach us directly.
          </p>

          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            <ContactTile href={`tel:${settings.phone.replace(/\s/g, "")}`} label="Call us" value={settings.phone} icon="phone" />
            <ContactTile href={wa} label="WhatsApp" value="Chat with us" icon="whatsapp" external accent />
            <ContactTile href={`mailto:${settings.email}`} label="Email" value={settings.email} icon="mail" wide />
            <li className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:col-span-2">
              <TileIcon kind="pin" />
              <div className="min-w-0">
                <p className="text-xs uppercase tracking-[0.2em] text-white/55">Office</p>
                <address className="mt-1 not-italic text-white/90">{settings.address}</address>
              </div>
            </li>
          </ul>
        </div>

        <div
          id="quote"
          className="relative scroll-mt-24 overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-6 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.8)] backdrop-blur md:p-10"
        >
          <div aria-hidden className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-gold/70 to-transparent" />
          <div className="mb-8">
            <p className="font-display text-2xl font-semibold">Request a quote</p>
            <p className="mt-1 text-sm text-white/60">Three quick steps. No account needed.</p>
          </div>
          <QuoteForm services={services} />
        </div>
      </section>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-10 text-sm text-white/70 md:flex-row md:items-center md:justify-between md:px-8">
          <div className="flex items-center gap-3 text-white">
            <Logo className="h-8 w-auto" />
            <span className="font-display font-semibold">{settings.companyName}</span>
          </div>
          <p>
            {settings.registration} · Managing Director: {settings.director}
          </p>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span>© {settings.companyName}. All rights reserved.</span>
            <CookieSettingsButton />
          </p>
        </div>
      </footer>

      <aside aria-label="Quick contact">
      <a
        href={wa}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp (opens in a new tab)"
        className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      >
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden>
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
        </svg>
      </a>
      </aside>
    </div>
  );
}
