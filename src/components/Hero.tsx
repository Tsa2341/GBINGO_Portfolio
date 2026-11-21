"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Service } from "@/lib/types";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function Hero({ tagline, intro, services }: { tagline: string; intro: string; services: Service[] }) {
  const root = useRef<HTMLElement>(null);
  const rings = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.from(".ring", { strokeDashoffset: 900, duration: 2.2, stagger: 0.18, ease: "power3.inOut" })
          .from(".ring-mark", { scale: 0.4, opacity: 0, transformOrigin: "50% 50%", duration: 1.2 }, "-=1.2")
          .from(".hero-word", { yPercent: 110, rotate: 4, duration: 1.2, stagger: 0.06 }, 0.3)
          .from(".hero-fade", { y: 24, opacity: 0, duration: 1, stagger: 0.1 }, "-=0.8")
          .from(".hero-chip", { y: 30, opacity: 0, duration: 0.9, stagger: 0.08 }, "-=0.7");

        gsap.to(".ring-outer", { rotate: 360, duration: 60, repeat: -1, ease: "none", transformOrigin: "50% 50%" });
        gsap.to(".ring-inner", { rotate: -360, duration: 40, repeat: -1, ease: "none", transformOrigin: "50% 50%" });

        gsap.to(".hero-content", {
          yPercent: -18,
          opacity: 0,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
        gsap.to(rings.current, {
          scale: 1.35,
          yPercent: 12,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });

        const xTo = gsap.quickTo(rings.current, "x", { duration: 1.2, ease: "power3" });
        const yTo = gsap.quickTo(rings.current, "y", { duration: 1.2, ease: "power3" });
        const onMove = (e: PointerEvent) => {
          xTo((e.clientX / window.innerWidth - 0.5) * 40);
          yTo((e.clientY / window.innerHeight - 0.5) * 40);
        };
        window.addEventListener("pointermove", onMove);
        return () => window.removeEventListener("pointermove", onMove);
      });
    },
    { scope: root },
  );

  const words = tagline.split(" ");

  return (
    <section
      ref={root}
      id="top"
      aria-labelledby="hero-heading"
      className="grain relative isolate flex min-h-dvh items-center overflow-hidden bg-navy-deep text-white"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_75%_40%,rgba(244,180,0,0.18),transparent_70%),radial-gradient(50%_50%_at_10%_90%,rgba(56,90,170,0.35),transparent_70%)]" />

      <div className="pointer-events-none absolute -right-40 top-1/2 -z-10 h-[130vmin] w-[130vmin] -translate-y-1/2 opacity-40 md:-right-[22vmin] md:h-[95vmin] md:w-[95vmin] md:opacity-80">
      <svg ref={rings} viewBox="0 0 400 400" className="h-full w-full" aria-hidden>
        <g className="ring-outer">
          <path
            className="ring"
            d="M320 90 A170 170 0 1 0 352 280"
            fill="none"
            stroke="rgba(255,255,255,0.3)"
            strokeWidth="22"
            strokeLinecap="round"
            strokeDasharray="900"
          />
          <circle cx="200" cy="200" r="190" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
        </g>
        <g className="ring-inner">
          <path
            className="ring"
            d="M286 128 A118 118 0 1 0 306 252"
            fill="none"
            stroke="var(--gold)"
            strokeWidth="24"
            strokeLinecap="round"
            strokeDasharray="900"
          />
        </g>
        <text
          className="ring-mark"
          x="200"
          y="232"
          textAnchor="middle"
          fontFamily="var(--font-display)"
          fontWeight="800"
          fontSize="96"
          fill="var(--gold)"
        >
          GB
        </text>
      </svg>
      </div>

      <div className="hero-content mx-auto w-full max-w-7xl px-5 pb-20 pt-32 md:px-8">
        <p className="hero-fade mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-gold-soft">
          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-gold" /> Kigali, Rwanda · Since 2020
        </p>
        <h1 id="hero-heading" className="max-w-4xl font-display text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-[1] tracking-tight">
          <span className="sr-only">{tagline}</span>
          <span aria-hidden>
            {words.map((w, i) => (
              <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                <span className="hero-word inline-block">{w}&nbsp;</span>
              </span>
            ))}
          </span>
        </h1>
        <p className="hero-fade mt-8 max-w-xl text-lg leading-relaxed text-white/80">{intro}</p>
        <div className="hero-fade mt-10 flex flex-wrap gap-4">
          <a
            href="#quote"
            className="group inline-flex items-center gap-3 rounded-full bg-gold px-7 py-4 font-semibold text-navy-deep transition-transform hover:scale-[1.03] active:scale-95"
          >
            Request a quote
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
          <a
            href="#projects"
            className="inline-flex items-center rounded-full border border-white/20 px-7 py-4 font-semibold text-white transition-colors hover:bg-white/10"
          >
            See our work
          </a>
        </div>

        <div className="mt-16 grid max-w-3xl gap-3 sm:grid-cols-3">
          {services.map((s, i) => (
            <a
              key={s.key}
              href="#services"
              className="hero-chip group rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-sm transition-colors hover:border-gold/60 hover:bg-white/[0.08]"
            >
              <span className="font-display text-sm text-gold">0{i + 1}</span>
              <p className="mt-1 text-sm font-medium leading-snug text-white/90">{s.title}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
