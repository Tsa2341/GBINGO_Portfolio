"use client";

import { useActionState, useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { sendQuote, type QuoteState } from "@/app/actions";
import { track } from "@/lib/analytics";
import type { Service } from "@/lib/types";

const steps = ["Services", "Details", "Contact"];
const ease = [0.22, 1, 0.36, 1] as const;

const field =
  "w-full rounded-2xl border border-white/25 bg-white/5 px-5 py-4 text-white placeholder:text-white/55 outline-none transition focus:border-gold focus:bg-white/10 focus-visible:ring-2 focus-visible:ring-gold";
const label = "mb-2 block text-sm font-medium text-white/85";

export function QuoteForm({ services }: { services: Service[] }) {
  const [state, action, pending] = useActionState<QuoteState, FormData>(sendQuote, { status: "idle" });
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<string[]>([]);
  const [details, setDetails] = useState("");
  // Send stays disabled until the contact fields are mounted, so a fast double-click on Continue can't submit an empty step.
  const [contactReady, setContactReady] = useState(false);
  const onContactMount = useCallback((el: HTMLInputElement | null) => setContactReady(!!el), []);
  const successRef = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  const moved = useRef(false);

  const canNext = step === 0 ? picked.length > 0 : step === 1 ? details.trim().length >= 10 : true;

  const toggle = (t: string) => {
    if (!started.current) {
      started.current = true;
      track("form_start", { form_name: "quote_request" });
    }
    setPicked((p) => (p.includes(t) ? p.filter((x) => x !== t) : [...p, t]));
  };

  const goTo = (next: number) => {
    moved.current = true;
    setStep(next);
    if (next > step) track("quote_step", { form_name: "quote_request", step: next + 1, step_name: steps[next] });
  };

  const focusHeading = useCallback((el: HTMLHeadingElement | null) => {
    if (el && moved.current) el.focus();
  }, []);

  useEffect(() => {
    if (state.status === "success") {
      track("generate_lead", { lead_source: "website_quote_form", services: picked.join(", ") });
      successRef.current?.focus();
    }
    // picked is read only at the moment of success
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.status]);

  if (state.status === "success") {
    return (
      <motion.div
        ref={successRef}
        tabIndex={-1}
        role="status"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="py-16 text-center outline-none"
      >
        <div aria-hidden className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gold text-4xl text-navy-deep">
          ✓
        </div>
        <h3 className="mt-8 font-display text-3xl font-semibold">Request received</h3>
        <p className="mt-3 text-white/75">Thank you — we’ll get back to you within one business day.</p>
      </motion.div>
    );
  }

  return (
    <form action={action} className="relative" aria-labelledby="quote-heading">
      <h3 id="quote-heading" className="sr-only">
        Request a quote
      </h3>
      <div aria-hidden className="hidden">
        <label htmlFor="company_website">Leave this field empty</label>
        <input id="company_website" type="text" name="company_website" tabIndex={-1} autoComplete="off" />
      </div>
      {picked.map((p) => (
        <input key={p} type="hidden" name="services" value={p} />
      ))}
      <input type="hidden" name="details" value={details} />

      <ol className="mb-10 flex items-center gap-3" aria-label="Form progress">
        {steps.map((s, i) => (
          <li key={s} className="flex flex-1 flex-col gap-2" aria-current={i === step ? "step" : undefined}>
            <div aria-hidden className="h-1 overflow-hidden rounded-full bg-white/15">
              <motion.div
                className="h-full bg-gold"
                initial={false}
                animate={{ width: i <= step ? "100%" : "0%" }}
                transition={{ duration: 0.6, ease }}
              />
            </div>
            <span className={`text-xs font-medium ${i <= step ? "text-white" : "text-white/60"}`}>
              <span className="sr-only">Step </span>
              {i + 1}. {s}
              {i < step && <span className="sr-only"> (completed)</span>}
            </span>
          </li>
        ))}
      </ol>
      <p className="sr-only" aria-live="polite">
        Step {step + 1} of {steps.length}: {steps[step]}
      </p>

      <div className="min-h-[22rem]">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.4, ease }}
          >
            {step === 0 && (
              <fieldset>
                <legend className="mb-6">
                  <h4 ref={focusHeading} tabIndex={-1} className="font-display text-2xl font-semibold outline-none">
                    What do you need?
                  </h4>
                  <span className="mt-1 block text-sm text-white/60">Choose one or more.</span>
                </legend>
                <div className="grid gap-3">
                  {[
                    ...services.map((s) => ({ title: s.title, summary: s.summary })),
                    { title: "Other supplies", summary: "Anything else your organisation needs." },
                  ].map(({ title: t, summary }, i) => {
                    const on = picked.includes(t);
                    return (
                      <button
                        key={t}
                        type="button"
                        aria-pressed={on}
                        aria-describedby={`quote-opt-${i}`}
                        onClick={() => toggle(t)}
                        className={`group flex items-center gap-4 rounded-2xl border px-5 py-4 text-left transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                          on
                            ? "border-gold bg-gold/[0.12] shadow-[0_0_0_1px_rgba(244,180,0,0.35),0_12px_30px_-12px_rgba(244,180,0,0.35)]"
                            : "border-white/15 bg-white/[0.03] hover:border-white/40 hover:bg-white/[0.06]"
                        }`}
                      >
                        <span className="min-w-0 flex-1">
                          <span className="block font-medium text-white">{t}</span>
                          <span id={`quote-opt-${i}`} className="mt-0.5 block text-sm text-white/55">
                            {summary}
                          </span>
                        </span>
                        <span
                          aria-hidden
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-bold transition ${
                            on ? "border-gold bg-gold text-navy-deep" : "border-white/30 text-transparent group-hover:border-white/60"
                          }`}
                        >
                          ✓
                        </span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            )}

            {step === 1 && (
              <div>
                <h4 ref={focusHeading} tabIndex={-1} className="mb-6 font-display text-2xl font-semibold outline-none">
                  Tell us about the request
                </h4>
                <label htmlFor="details" className={label}>
                  Request details
                </label>
                <textarea
                  id="details"
                  rows={7}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Items, quantities, specifications, delivery date…"
                  aria-describedby="details-hint"
                  aria-required="true"
                  className={field}
                />
                <p id="details-hint" className="mt-2 text-sm text-white/70">
                  At least 10 characters.
                </p>
              </div>
            )}

            {step === 2 && (
              <div>
                <h4 ref={focusHeading} tabIndex={-1} className="mb-6 font-display text-2xl font-semibold outline-none">
                  How can we reach you?
                </h4>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="quote-name" className={label}>
                      Full name <span aria-hidden>*</span>
                    </label>
                    <input id="quote-name" ref={onContactMount} name="name" required autoComplete="name" className={field} />
                  </div>
                  <div>
                    <label htmlFor="quote-org" className={label}>
                      Organisation
                    </label>
                    <input id="quote-org" name="organisation" autoComplete="organization" className={field} />
                  </div>
                  <div>
                    <label htmlFor="quote-email" className={label}>
                      Email <span aria-hidden>*</span>
                    </label>
                    <input id="quote-email" name="email" type="email" required autoComplete="email" className={field} />
                  </div>
                  <div>
                    <label htmlFor="quote-phone" className={label}>
                      Phone
                    </label>
                    <input id="quote-phone" name="phone" type="tel" autoComplete="tel" className={field} />
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {state.status === "error" && (
        <p role="alert" className="mt-4 rounded-xl bg-red-500/20 px-4 py-3 text-sm text-red-100">
          {state.message}
        </p>
      )}

      <div className="mt-8 flex items-center justify-between gap-4">
        {step > 0 ? (
          <button
            type="button"
            onClick={() => goTo(step - 1)}
            className="rounded-full px-6 py-3 font-medium text-white/80 hover:text-white focus-visible:outline-2 focus-visible:outline-gold"
          >
            <span aria-hidden>← </span>Back
          </button>
        ) : (
          <span id="quote-next-hint" className={`min-w-0 text-sm leading-snug text-white/50 ${canNext ? "invisible" : ""}`}>
            Pick at least one to continue
          </span>
        )}
        {step < steps.length - 1 ? (
          <button
            type="button"
            aria-disabled={!canNext}
            onClick={() => canNext && goTo(step + 1)}
            aria-describedby={canNext ? undefined : "quote-next-hint"}
            className="shrink-0 whitespace-nowrap rounded-full bg-gold px-7 py-4 font-semibold text-navy-deep transition hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white aria-disabled:cursor-not-allowed aria-disabled:bg-white/10 aria-disabled:text-white/55 aria-disabled:hover:scale-100"
          >
            Continue<span aria-hidden> →</span>
          </button>
        ) : (
          <button
            type="submit"
            disabled={pending || !contactReady}
            className="shrink-0 whitespace-nowrap rounded-full bg-gold px-7 py-4 font-semibold text-navy-deep transition hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:opacity-60"
          >
            {pending ? "Sending…" : "Send request"}
          </button>
        )}
      </div>
    </form>
  );
}
