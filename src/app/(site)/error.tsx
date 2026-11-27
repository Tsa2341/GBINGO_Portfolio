"use client";

import { useEffect } from "react";
import { Logo } from "@/components/Logo";

export default function Maintenance({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="grain relative flex min-h-svh items-center justify-center overflow-hidden bg-navy-deep px-5 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_50%_at_50%_40%,rgba(244,180,0,0.15),transparent_70%)]" />
      <div className="relative max-w-lg text-center">
        <Logo className="mx-auto h-16 w-auto" />
        <p className="mt-10 text-xs font-semibold uppercase tracking-[0.3em] text-gold">Under maintenance</p>
        <h1 className="mt-4 font-display text-4xl font-semibold leading-tight md:text-5xl">
          We’ll be back shortly.
        </h1>
        <p className="mt-5 text-white/60">
          Our website is being updated. Please try again in a few minutes.
        </p>
        <button
          onClick={retry}
          className="mt-10 rounded-full bg-gold px-7 py-3.5 font-semibold text-navy-deep transition-transform hover:scale-[1.03] active:scale-95"
        >
          Try again
        </button>
      </div>
    </main>
  );
}
