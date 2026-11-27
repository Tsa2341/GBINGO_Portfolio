"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import Snap from "lenis/snap";
import type { Settings } from "@/lib/types";
import { Reveal } from "./Reveal";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const COPIES = 3;

function ValuesCarousel({ values }: { values: string[] }) {
  const frame = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        const box = frame.current!;
        const el = list.current!;
        const items = Array.from(el.children) as HTMLElement[];
        const offset = (k: number) => items[k].offsetLeft - items[0].offsetLeft;
        const setWidth = () => offset(values.length);

        const lenis = new Lenis({
          wrapper: box,
          content: el,
          orientation: "horizontal",
          gestureOrientation: "horizontal",
          lerp: 0.1,
          autoRaf: false,
        });
        const tick = (time: number) => lenis.raf(time * 1000);
        gsap.ticker.add(tick);

        // Once the scroll reaches a copy, jump back one set so the loop never runs out.
        const wrap = () => {
          if (lenis.scroll >= setWidth()) lenis.scrollTo(lenis.scroll - setWidth(), { immediate: true, force: true });
        };

        const snap = new Snap(lenis, { type: "mandatory", duration: 0.6, onSnapComplete: wrap });
        const removeSnaps = items.map((_, k) => snap.add(offset(k)));

        const nearest = () => {
          let k = 0;
          while (k < items.length - 1 && offset(k + 1) <= lenis.scroll + 1) k++;
          return k;
        };

        let paused = false;
        const step = () => {
          if (!paused && !lenis.isScrolling) {
            lenis.scrollTo(offset(nearest() + 1), {
              duration: 0.7,
              easing: (t) => 1 - Math.pow(1 - t, 3),
              force: true,
              onComplete: wrap,
            });
          }
          call = gsap.delayedCall(1.5, step);
        };
        let call = gsap.delayedCall(1, step);

        const pause = () => (paused = true);
        const resume = () => (paused = false);
        box.addEventListener("mouseenter", pause);
        box.addEventListener("mouseleave", resume);
        box.addEventListener("focusin", pause);
        box.addEventListener("focusout", resume);
        return () => {
          call.kill();
          removeSnaps.forEach((remove) => remove());
          snap.destroy();
          gsap.ticker.remove(tick);
          lenis.destroy();
          box.removeEventListener("mouseenter", pause);
          box.removeEventListener("mouseleave", resume);
          box.removeEventListener("focusin", pause);
          box.removeEventListener("focusout", resume);
        };
      });
    },
    { scope: frame, dependencies: [values] },
  );

  return (
    <div
      ref={frame}
      data-lenis-prevent-horizontal
      className="-mx-2 mt-6 overflow-x-auto overflow-y-hidden px-2 scrollbar-none mask-[linear-gradient(90deg,transparent,black_2rem,black_calc(100%-2rem),transparent)] md:-mx-3 md:px-3 motion-reduce:mask-none"
    >
      <ul ref={list} className="flex w-max gap-2 motion-reduce:w-auto motion-reduce:flex-wrap">
        {Array.from({ length: COPIES }, (_, copy) =>
          values.map((v) => (
            <li
              key={`${copy}-${v}`}
              aria-hidden={copy > 0 || undefined}
              className={`whitespace-nowrap rounded-full border border-navy/15 px-5 py-2.5 font-medium text-navy transition-colors hover:border-gold hover:bg-gold hover:text-navy-deep ${copy > 0 ? "motion-reduce:hidden" : ""}`}
            >
              {v}
            </li>
          )),
        )}
      </ul>
    </div>
  );
}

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
    <section ref={root} id="about" aria-labelledby="about-heading" className="relative scroll-mt-18 bg-paper py-28 md:py-40">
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
          <Reveal delay={0.1} className="rounded-3xl border border-navy/10 bg-white p-8 md:p-12 overflow-hidden">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted">Core values</p>
            <ValuesCarousel values={settings.values} />
            <p className="mt-6 md:mt-10 text-xs font-semibold uppercase tracking-[0.3em] text-muted">We serve</p>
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
