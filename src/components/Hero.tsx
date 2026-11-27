"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Partner, Project, Service, Settings } from "@/lib/types";
import { HeroCtas } from "./HeroCtas";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const categoryLabel = { stationery: "Stationery", branding: "Branding", it: "IT solutions", general: "Supplies" } as const;

type Card =
  | { kind: "project"; project: Project }
  | { kind: "service"; service: Service }
  | { kind: "partner"; partner: Partner };

function WorkCard({ card }: { card: Card }) {
  if (card.kind === "partner") {
    return (
      <div className="flex h-28 items-center justify-center rounded-2xl bg-white px-6 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)]">
        <div className="relative h-14 w-full">
          <Image src={card.partner.logo} alt="" fill sizes="220px" className="object-contain mix-blend-multiply" />
        </div>
      </div>
    );
  }
  if (card.kind === "service") {
    const s = card.service;
    return (
      <div className="rounded-2xl border border-gold/25 bg-gradient-to-br from-gold/[0.14] to-transparent p-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">{categoryLabel[s.key]}</p>
        <p className="mt-2 font-display text-lg leading-snug text-white">{s.title}</p>
        <ul className="mt-3 space-y-1 text-sm text-white/60">
          {s.items.slice(0, 3).map((it) => (
            <li key={it}>— {it}</li>
          ))}
        </ul>
      </div>
    );
  }
  const p = card.project;
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-5 backdrop-blur-sm">
      <div className="flex items-center gap-3">
        {p.logo && (
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-white">
            <Image src={p.logo} alt="" fill sizes="40px" className="object-contain p-1" />
          </div>
        )}
        <p className="text-xs font-medium text-white/60">{p.client}</p>
      </div>
      <p className="mt-4 font-display text-lg leading-snug text-white">{p.title}</p>
      {p.highlight && <p className="mt-3 text-sm font-semibold text-gold">{p.highlight}</p>}
    </div>
  );
}

export function Hero({
  settings,
  services,
  projects,
  partners,
}: {
  settings: Settings;
  services: Service[];
  projects: Project[];
  partners: Partner[];
}) {
  const root = useRef<HTMLElement>(null);

  const cards: Card[] = [
    ...projects.map((project) => ({ kind: "project" as const, project })),
    ...services.map((service) => ({ kind: "service" as const, service })),
    ...partners.map((partner) => ({ kind: "partner" as const, partner })),
  ];
  // Interleave kinds, then deal into three columns.
  const mixed = cards.map((c, i) => ({ c, k: (i * 7) % cards.length })).sort((a, b) => a.k - b.k).map((x) => x.c);
  const columns = [0, 1, 2].map((col) => mixed.filter((_, i) => i % 3 === col));

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .from(".hw-col", { y: 160, opacity: 0, duration: 1.8, stagger: 0.15 }, 0)
          .from(".hw-line", { yPercent: 110, duration: 1.1, stagger: 0.08 }, 0.2)
          .from(".hw-fade", { y: 20, opacity: 0, duration: 0.9, stagger: 0.1 }, 0.7);
        // Start states are now applied, so the pre-paint hiding can lift without a flash.
        delete document.documentElement.dataset.intro;

        gsap.to(".hw-copy", {
          yPercent: -12,
          opacity: 0,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
        gsap.to(".hw-wall", {
          yPercent: -8,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
    },
    { scope: root },
  );

  const lines = ["Supplies, branding", "and IT that keep", "organisations moving."];

  return (
    <section
      ref={root}
      id="top"
      aria-labelledby="hero-heading"
      className="grain relative isolate flex min-h-svh items-end overflow-hidden bg-navy-deep text-white lg:items-center"
    >
      <div className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(50%_60%_at_80%_40%,rgba(244,180,0,0.12),transparent_70%),radial-gradient(45%_50%_at_0%_100%,rgba(56,90,170,0.3),transparent_70%)]" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-full bg-[linear-gradient(to_top,#0b1324_0%,#0b1324_28%,rgba(11,19,36,0.94)_40%,rgba(11,19,36,0.8)_52%,rgba(11,19,36,0.55)_64%,rgba(11,19,36,0.28)_78%,rgba(11,19,36,0.08)_90%,transparent_100%)] lg:hidden"
      />

      <div className="mx-auto flex w-full max-w-7xl flex-col px-5 pb-12 pt-28 md:px-8 lg:pb-16">
        <div className="hw-copy relative z-10 min-w-0 [text-shadow:0_2px_20px_rgba(11,19,36,0.85)] lg:max-w-[46%] lg:[text-shadow:none]">
          <p className="hw-fade mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            {settings.companyName} · Kigali, Rwanda
          </p>
          <h1 id="hero-heading" className="font-display text-[clamp(2.4rem,4.2vw,4rem)] font-semibold leading-[1.02] tracking-tight">
            <span className="sr-only">{settings.tagline}</span>
            <span aria-hidden>
              {lines.map((l, i) => (
                <span key={l} className="block overflow-hidden pb-[0.06em]">
                  <span className={`hw-line block ${i === lines.length - 1 ? "text-gold" : ""}`}>{l}</span>
                </span>
              ))}
            </span>
          </h1>
          <p className="hw-fade mt-6 hidden max-w-lg text-lg leading-relaxed text-white/70 sm:block">{settings.intro}</p>
          <HeroCtas className="hw-fade mt-9" />
        </div>

        <div
          className="hw-wall absolute inset-0 -z-10 min-w-0 opacity-70 [mask-image:linear-gradient(180deg,transparent,black_18%)] lg:left-auto lg:z-0 lg:w-[calc(min(50vw,44rem)+max(0px,(100vw-80rem)/2))] lg:opacity-100 lg:[mask-composite:intersect] lg:[mask-image:linear-gradient(180deg,transparent_6%,black_26%,black_84%,transparent),linear-gradient(90deg,transparent,black_12rem)]"
          aria-hidden
        >
          <div className="marquee grid h-full -rotate-6 scale-110 grid-cols-2 gap-3 px-4 sm:grid-cols-3 lg:w-[min(50vw,44rem)] lg:gap-4 lg:pl-16 lg:pr-8">
            {columns.map((col, ci) => (
              <div key={ci} className={`hw-col overflow-hidden ${ci === 2 ? "hidden sm:block" : ""}`}>
                <div
                  className="marquee-track flex flex-col gap-4"
                  style={{
                    animationName: ci === 1 ? "wall-down" : "wall-up",
                    animationDuration: `${48 + ci * 10}s`,
                  }}
                >
                  {[...col, ...col, ...col, ...col].map((card, i) => (
                    <WorkCard key={i} card={card} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
}
