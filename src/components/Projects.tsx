"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import type { Project, ServiceCategory } from "@/lib/types";

const filters: { key: ServiceCategory | "all"; label: string }[] = [
  { key: "all", label: "All work" },
  { key: "stationery", label: "Stationery" },
  { key: "branding", label: "Branding & Print" },
  { key: "it", label: "IT" },
  { key: "general", label: "General Supplies" },
];

const ease = [0.22, 1, 0.36, 1] as const;

export function Projects({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<ServiceCategory | "all">("all");
  const [active, setActive] = useState<number | null>(null);
  const available = filters.filter((f) => f.key === "all" || projects.some((p) => p.category === f.key));
  const shown = projects.map((p, i) => ({ p, i })).filter(({ p }) => filter === "all" || p.category === filter);
  const current = active === null ? null : projects[active];

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <section id="projects" className="bg-paper py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted">Track record</p>
            <h2 className="mt-6 max-w-2xl font-display text-[clamp(2.25rem,5vw,4.5rem)] font-semibold leading-[1.02] tracking-tight text-navy">
              Delivered for institutions that can’t afford delays.
            </h2>
          </div>
          <LayoutGroup>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
              {available.map((f) => (
                <button
                  key={f.key}
                  role="tab"
                  aria-selected={filter === f.key}
                  onClick={() => setFilter(f.key)}
                  className="relative rounded-full px-4 py-2 text-sm font-medium text-navy"
                >
                  {filter === f.key && (
                    <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-navy" transition={{ duration: 0.5, ease }} />
                  )}
                  <span className={`relative transition-colors ${filter === f.key ? "text-white" : ""}`}>{f.label}</span>
                </button>
              ))}
            </div>
          </LayoutGroup>
        </div>

        <motion.ul layout className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {shown.map(({ p, i }) => (
              <motion.li
                key={`${p.client}-${p.title}`}
                layout
                initial={{ opacity: 0, scale: 0.94, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.6, ease }}
              >
                <button
                  onClick={() => setActive(i)}
                  className="group flex h-full w-full flex-col rounded-3xl border border-navy/10 bg-white p-7 text-left transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(20,33,61,0.45)]"
                >
                  <div className="flex items-center justify-between">
                    <div className="relative h-14 w-24">
                      {p.logo && <Image src={p.logo} alt={`${p.client} logo`} fill sizes="96px" className="object-contain object-left" />}
                    </div>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-navy/15 text-navy transition-all duration-300 group-hover:rotate-45 group-hover:border-gold group-hover:bg-gold">
                      ↗
                    </span>
                  </div>
                  <p className="mt-8 text-sm font-medium text-muted">{p.client}</p>
                  <h3 className="mt-1 font-display text-2xl font-semibold leading-tight text-navy">{p.title}</h3>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-navy/70">{p.summary}</p>
                  {p.highlight && (
                    <span className="mt-auto pt-6">
                      <span className="inline-flex items-center gap-2 rounded-full bg-gold/15 px-3 py-1.5 text-xs font-semibold text-navy">
                        ★ {p.highlight}
                      </span>
                    </span>
                  )}
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>

      <AnimatePresence>
        {current && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-end justify-center bg-navy-deep/70 p-4 backdrop-blur-md sm:items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            data-lenis-prevent
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-title"
              className="relative w-full max-w-xl rounded-3xl bg-white p-8 md:p-10"
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ duration: 0.5, ease }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActive(null)}
                aria-label="Close"
                className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-navy/5 text-navy hover:bg-navy/10"
              >
                ✕
              </button>
              <div className="relative h-16 w-32">
                {current.logo && <Image src={current.logo} alt="" fill sizes="128px" className="object-contain object-left" />}
              </div>
              <p className="mt-8 text-sm font-medium text-muted">{current.client}</p>
              <h3 id="project-title" className="mt-1 font-display text-3xl font-semibold text-navy">
                {current.title}
              </h3>
              <p className="mt-5 leading-relaxed text-navy/80">{current.summary}</p>
              {current.highlight && (
                <p className="mt-6 inline-flex rounded-full bg-gold/15 px-4 py-2 text-sm font-semibold text-navy">★ {current.highlight}</p>
              )}
              <a
                href="#quote"
                onClick={() => setActive(null)}
                className="mt-8 flex w-full items-center justify-center rounded-full bg-navy px-6 py-4 font-semibold text-white transition-colors hover:bg-navy-deep"
              >
                Start a similar project
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
