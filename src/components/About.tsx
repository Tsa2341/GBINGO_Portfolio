"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Settings } from "@/lib/types";
import { Reveal } from "./Reveal";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function About({ settings }: { settings: Settings }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".about-word",
          { opacity: 0.12 },
          {
            opacity: 1,
            stagger: 0.05,
            ease: "none",
            scrollTrigger: { trigger: ".about-statement", start: "top 80%", end: "bottom 45%", scrub: true },
          },
        );
        gsap.utils.toArray<HTMLElement>(".stat-num").forEach((el) => {
          const target = Number(el.dataset.value);
          const obj = { v: 0 };
          gsap.to(obj, {
            v: target,
            duration: 2,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
            onUpdate: () => {
              el.textContent = Math.round(obj.v).toString();
            },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="about" aria-labelledby="about-heading" className="relative scroll-mt-20 bg-paper py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <h2 id="about-heading" className="mb-10 text-xs font-semibold uppercase tracking-[0.3em] text-muted">
          About us
        </h2>
        <p className="about-statement max-w-5xl font-display text-[clamp(1.75rem,4vw,3.5rem)] font-medium leading-[1.15] tracking-tight text-navy">
          {settings.mission.split(" ").map((w, i) => (
            <span key={i} className="about-word">
              {w}{" "}
            </span>
          ))}
        </p>

        <dl className="mt-24 grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-navy/10 md:grid-cols-4">
          {settings.stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse bg-paper p-6 md:p-10">
              <dt className="mt-3 text-sm text-muted">{s.label}</dt>
              <dd className="font-display text-5xl font-semibold text-navy md:text-7xl">
                <span className="sr-only">
                  {s.value}
                  {s.suffix}
                </span>
                <span aria-hidden>
                  <span className="stat-num" data-value={s.value}>
                    {s.value}
                  </span>
                  <span className="text-gold">{s.suffix}</span>
                </span>
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-24 grid gap-10 md:grid-cols-2">
          <Reveal className="rounded-3xl bg-navy p-8 text-white md:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">Vision</p>
            <p className="mt-6 font-display text-2xl leading-snug md:text-3xl">{settings.vision}</p>
          </Reveal>
          <Reveal delay={0.1} className="rounded-3xl border border-navy/10 bg-white p-8 md:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted">Core values</p>
            <ul className="mt-6 flex flex-wrap gap-3">
              {settings.values.map((v) => (
                <li
                  key={v}
                  className="rounded-full border border-navy/15 px-5 py-2.5 font-medium text-navy transition-colors hover:border-gold hover:bg-gold hover:text-navy-deep"
                >
                  {v}
                </li>
              ))}
            </ul>
            <p className="mt-10 text-xs font-semibold uppercase tracking-[0.3em] text-muted">We serve</p>
            <ul className="mt-4 space-y-2 text-navy/80">
              {settings.clients.map((c) => (
                <li key={c} className="flex items-center gap-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
