"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import { applyConsent, CONSENT_EVENT, readConsent, type ConsentChoice } from "@/lib/analytics";

const CHANGE_EVENT = "gbingo:consent-change";

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

const getSnapshot = () => readConsent() ?? "unset";
const getServerSnapshot = () => "pending";

export function ConsentBanner() {
  const consent = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [reopened, setReopened] = useState(false);

  useEffect(() => {
    const reopen = () => setReopened(true);
    window.addEventListener(CONSENT_EVENT, reopen);
    return () => window.removeEventListener(CONSENT_EVENT, reopen);
  }, []);

  const open = consent === "unset" || reopened;

  const choose = (choice: ConsentChoice) => {
    applyConsent(choice);
    setReopened(false);
    window.dispatchEvent(new Event(CHANGE_EVENT));
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.section
          role="region"
          aria-label="Cookie preferences"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 40, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-4 bottom-4 z-[70] mx-auto max-w-xl rounded-2xl border border-navy/10 bg-white p-5 text-navy shadow-2xl sm:bottom-6 sm:p-6"
        >
          <h2 className="font-display text-lg font-semibold">Cookies & analytics</h2>
          <p className="mt-2 text-sm leading-relaxed text-navy/80">
            We use analytics cookies to understand how visitors use this site and improve it. They are only set if you accept.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => choose("granted")}
              className="rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-deep"
            >
              Accept analytics
            </button>
            <button
              type="button"
              onClick={() => choose("denied")}
              className="rounded-full border border-navy/25 px-5 py-2.5 text-sm font-semibold text-navy hover:bg-navy/5"
            >
              Decline
            </button>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
