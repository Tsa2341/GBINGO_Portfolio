"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Service, ServiceCategory } from "@/lib/types";

gsap.registerPlugin(useGSAP, ScrollTrigger);

function Glyph({ kind }: { kind: ServiceCategory }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const };
  if (kind === "stationery")
    return (
      <svg viewBox="0 0 120 120" className="h-full w-full">
        <rect x="22" y="30" width="62" height="78" rx="4" {...common} />
        <rect x="34" y="16" width="62" height="78" rx="4" {...common} className="text-gold" />
        <path d="M46 38h38M46 50h38M46 62h26" {...common} className="text-gold" />
      </svg>
    );
  if (kind === "branding")
    return (
      <svg viewBox="0 0 120 120" className="h-full w-full">
        <path d="M24 26h72v44H24z" {...common} />
        <path d="M60 70v34M44 104h32" {...common} />
        <circle cx="60" cy="48" r="12" {...common} className="text-gold" />
        <path d="M36 36l10 10M84 36 74 46" {...common} className="text-gold" />
      </svg>
    );
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full">
      <rect x="18" y="24" width="84" height="54" rx="4" {...common} />
      <path d="M8 92h104l-8-14H16z" {...common} />
      <path d="M46 44l-10 8 10 8M74 44l10 8-10 8M64 40l-8 24" {...common} className="text-gold" />
    </svg>
  );
}

export function Services({ services }: { services: Service[] }) {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - window.innerWidth;
        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            scrub: true,
            pin: true,
            invalidateOnRefresh: true,
          },
        });
        gsap.utils.toArray<HTMLElement>(".service-panel").forEach((panel) => {
          gsap.from(panel.querySelectorAll(".service-item"), {
            x: 60,
            opacity: 0,
            stagger: 0.06,
            scrollTrigger: { trigger: panel, containerAnimation: tween, start: "left 70%", toggleActions: "play none none reverse" },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="services" aria-labelledby="services-heading" className="relative overflow-hidden bg-navy-deep text-white">
      <div ref={track} className="flex flex-col lg:h-svh lg:w-max lg:flex-row lg:items-center">
        <div className="flex shrink-0 flex-col justify-center px-5 py-24 md:px-8 lg:w-[max(38vw,calc((100vw-80rem)/2+30rem))] lg:py-0 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">What we do</p>
          <h2 id="services-heading" className="mt-6 font-display text-[clamp(2.25rem,5vw,4.5rem)] font-semibold leading-[1.02] tracking-tight">
            Three lines of service. One reliable partner.
          </h2>
          <p className="mt-6 max-w-sm text-white/75">
            From the paper on your desk to the network behind it — sourced, branded and supported by one team.
          </p>
          <p aria-hidden className="mt-10 hidden items-center gap-3 text-sm text-white/65 lg:flex">
            Keep scrolling <span className="inline-block h-px w-16 bg-gold" />
          </p>
        </div>

        {services.map((s, i) => (
          <article
            key={s.key}
            className="service-panel relative flex shrink-0 flex-col justify-between border-t border-white/10 px-5 py-16 md:px-8 lg:h-[min(78vh,44rem)] lg:w-[min(62vw,820px)] lg:border-l lg:border-t-0 lg:px-14 lg:py-14"
          >
            <div className="flex items-start justify-between gap-8">
              <div>
                <span
                  aria-hidden
                  data-num={`0${i + 1}`}
                  className="block font-display text-7xl font-semibold leading-none text-white/10 before:content-[attr(data-num)] lg:text-9xl"
                />
                <h3 className="mt-2 max-w-md font-display text-3xl font-semibold leading-tight lg:text-4xl">{s.title}</h3>
                <p className="mt-4 max-w-md text-white/75">{s.summary}</p>
              </div>
              <div aria-hidden className="hidden h-28 w-28 shrink-0 text-white/70 sm:block lg:h-40 lg:w-40">
                <Glyph kind={s.key} />
              </div>
            </div>
            <ul className="mt-10 grid gap-x-8 sm:grid-cols-2">
              {s.items.map((item) => (
                <li key={item} className="service-item flex items-center gap-3 border-b border-white/10 py-4 text-white/85">
                  <span className="text-gold">✦</span>
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
        <div className="hidden shrink-0 lg:block lg:w-[10vw]" />
      </div>
    </section>
  );
}
