import type { Service, Settings } from "@/lib/types";
import { QuoteForm } from "./QuoteForm";
import { Logo } from "./Logo";

export function Contact({ settings, services }: { settings: Settings; services: Service[] }) {
  const wa = `https://wa.me/${settings.whatsapp}?text=${encodeURIComponent("Hello G.BINGO, I would like a quote.")}`;

  return (
    <footer id="contact" className="grain relative overflow-hidden bg-navy-deep text-white">
      <div id="quote" className="mx-auto grid max-w-7xl gap-16 px-5 py-28 md:px-8 md:py-36 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">Get in touch</p>
          <h2 className="mt-6 font-display text-[clamp(2.5rem,6vw,5.5rem)] font-semibold leading-[0.98] tracking-tight">
            Let’s supply your next order.
          </h2>
          <dl className="mt-14 space-y-8">
            <div>
              <dt className="text-xs uppercase tracking-[0.25em] text-white/40">Phone & WhatsApp</dt>
              <dd className="mt-2 font-display text-2xl">
                <a href={`tel:${settings.phone.replace(/\s/g, "")}`} className="hover:text-gold">
                  {settings.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.25em] text-white/40">Email</dt>
              <dd className="mt-2 font-display text-2xl break-all">
                <a href={`mailto:${settings.email}`} className="hover:text-gold">
                  {settings.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.25em] text-white/40">Office</dt>
              <dd className="mt-2 text-lg text-white/80">{settings.address}</dd>
            </div>
          </dl>
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-12 inline-flex items-center gap-3 rounded-full border border-white/20 px-6 py-3.5 font-semibold transition-colors hover:border-[#25D366] hover:bg-[#25D366] hover:text-navy-deep"
          >
            Chat on WhatsApp
          </a>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 backdrop-blur md:p-10">
          <QuoteForm services={services} />
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-10 text-sm text-white/50 md:flex-row md:items-center md:justify-between md:px-8">
          <div className="flex items-center gap-3 text-white">
            <Logo className="h-8 w-8" />
            <span className="font-display font-semibold">{settings.companyName}</span>
          </div>
          <p>
            {settings.registration} · Managing Director: {settings.director}
          </p>
          <p>© {settings.companyName}. All rights reserved.</p>
        </div>
      </div>

      <a
        href={wa}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition-transform hover:scale-110"
      >
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden>
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
        </svg>
      </a>
    </footer>
  );
}
