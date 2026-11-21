"use client";

import { useActionState, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { sendQuote, type QuoteState } from "@/app/actions";
import type { Service } from "@/lib/types";

const steps = ["Services", "Details", "Contact"];
const ease = [0.22, 1, 0.36, 1] as const;

const field =
  "w-full rounded-2xl border border-white/15 bg-white/5 px-5 py-4 text-white placeholder:text-white/35 outline-none transition focus:border-gold focus:bg-white/10";

export function QuoteForm({ services }: { services: Service[] }) {
  const [state, action, pending] = useActionState<QuoteState, FormData>(sendQuote, { status: "idle" });
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<string[]>([]);
  const [details, setDetails] = useState("");

  const canNext = step === 0 ? picked.length > 0 : step === 1 ? details.trim().length >= 10 : true;
  const toggle = (t: string) => setPicked((p) => (p.includes(t) ? p.filter((x) => x !== t) : [...p, t]));

  if (state.status === "success") {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="py-16 text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gold text-4xl text-navy-deep">✓</div>
        <h3 className="mt-8 font-display text-3xl font-semibold">Request received</h3>
        <p className="mt-3 text-white/60">Thank you — we’ll get back to you within one business day.</p>
      </motion.div>
    );
  }

  return (
    <form action={action} className="relative">
      <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      {picked.map((p) => (
        <input key={p} type="hidden" name="services" value={p} />
      ))}
      <input type="hidden" name="details" value={details} />

      <ol className="mb-10 flex items-center gap-3">
        {steps.map((s, i) => (
          <li key={s} className="flex flex-1 flex-col gap-2">
            <div className="h-1 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full bg-gold"
                initial={false}
                animate={{ width: i <= step ? "100%" : "0%" }}
                transition={{ duration: 0.6, ease }}
              />
            </div>
            <span className={`text-xs font-medium ${i <= step ? "text-white" : "text-white/40"}`}>
              {i + 1}. {s}
            </span>
          </li>
        ))}
      </ol>

      <div className="min-h-[300px]">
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
                <legend className="mb-6 font-display text-2xl font-semibold">What do you need?</legend>
                <div className="grid gap-3">
                  {[...services.map((s) => s.title), "Other supplies"].map((t) => {
                    const on = picked.includes(t);
                    return (
                      <button
                        key={t}
                        type="button"
                        aria-pressed={on}
                        onClick={() => toggle(t)}
                        className={`flex items-center justify-between rounded-2xl border px-5 py-4 text-left font-medium transition ${
                          on ? "border-gold bg-gold text-navy-deep" : "border-white/15 bg-white/5 text-white hover:border-white/40"
                        }`}
                      >
                        {t}
                        <span className={`flex h-6 w-6 items-center justify-center rounded-full border ${on ? "border-navy-deep" : "border-white/30"}`}>
                          {on ? "✓" : ""}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            )}

            {step === 1 && (
              <div>
                <label htmlFor="details" className="mb-6 block font-display text-2xl font-semibold">
                  Tell us about the request
                </label>
                <textarea
                  id="details"
                  rows={7}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Items, quantities, specifications, delivery date…"
                  className={field}
                />
              </div>
            )}

            {step === 2 && (
              <div>
                <p className="mb-6 font-display text-2xl font-semibold">How can we reach you?</p>
                <div className="grid gap-3 sm:grid-cols-2">
                  <input name="name" required placeholder="Full name *" autoComplete="name" className={field} />
                  <input name="organisation" placeholder="Organisation" autoComplete="organization" className={field} />
                  <input name="email" type="email" required placeholder="Email *" autoComplete="email" className={field} />
                  <input name="phone" type="tel" placeholder="Phone" autoComplete="tel" className={field} />
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {state.status === "error" && (
        <p role="alert" className="mt-4 rounded-xl bg-red-500/15 px-4 py-3 text-sm text-red-200">
          {state.message}
        </p>
      )}

      <div className="mt-8 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => setStep((s) => s - 1)}
          className={`rounded-full px-6 py-3 font-medium text-white/70 hover:text-white ${step === 0 ? "invisible" : ""}`}
        >
          ← Back
        </button>
        {step < steps.length - 1 ? (
          <button
            type="button"
            disabled={!canNext}
            onClick={() => setStep((s) => s + 1)}
            className="rounded-full bg-gold px-8 py-4 font-semibold text-navy-deep transition hover:scale-[1.03] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100"
          >
            Continue →
          </button>
        ) : (
          <button
            type="submit"
            disabled={pending}
            className="rounded-full bg-gold px-8 py-4 font-semibold text-navy-deep transition hover:scale-[1.03] disabled:opacity-60"
          >
            {pending ? "Sending…" : "Send request"}
          </button>
        )}
      </div>
    </form>
  );
}
