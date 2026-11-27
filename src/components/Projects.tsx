"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { track } from "@/lib/analytics";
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

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const open = (i: number, trigger: HTMLElement) => {
    triggerRef.current = trigger;
    setActive(i);
    track("view_project", { project: projects[i]?.title, client: projects[i]?.client });
  };

  const close = () => {
    setActive(null);
    triggerRef.current?.focus();
  };

  useEffect(() => {
    if (active === null) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return close();
      if (e.key !== "Tab" || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <section id="projects" aria-labelledby="projects-heading" className="scroll-mt-18 bg-paper py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted">Track record</p>
            <h2 id="projects-heading" className="mt-6 max-w-2xl font-display text-[clamp(2.25rem,5vw,4.5rem)] font-semibold leading-[1.02] tracking-tight text-navy">
              Delivered for institutions that can’t afford delays.
            </h2>
          </div>
          <LayoutGroup>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by service">
              {available.map((f) => (
                <button
                  key={f.key}
                  type="button"
                  aria-pressed={filter === f.key}
                  onClick={() => {
                    setFilter(f.key);
                    track("filter_projects", { filter: f.key });
                  }}
                  className="relative rounded-full px-4 py-2 text-sm font-medium text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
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

        <p className="sr-only" aria-live="polite">
          Showing {shown.length} {shown.length === 1 ? "project" : "projects"}
        </p>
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
                <article className="group relative flex h-full w-full flex-col rounded-3xl border border-navy/10 bg-white p-7 transition-shadow duration-500 focus-within:ring-2 focus-within:ring-navy hover:shadow-[0_30px_60px_-30px_rgba(20,33,61,0.45)]">
                  <div className="flex items-center justify-between">
                    <div className="relative h-14 w-24">
                      {p.logo && <Image src={p.logo} alt="" fill sizes="96px" className="object-contain object-left" />}
                    </div>
                    <span
                      aria-hidden
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-navy/15 text-navy transition-all duration-300 group-hover:rotate-45 group-hover:border-gold group-hover:bg-gold"
                    >
                      ↗
                    </span>
                  </div>
                  <p className="mt-8 text-sm font-medium text-muted">{p.client}</p>
                  <h3 className="mt-1 font-display text-2xl font-semibold leading-tight text-navy">
                    <button
                      type="button"
                      onClick={(e) => open(i, e.currentTarget)}
                      aria-haspopup="dialog"
                      className="text-left outline-none after:absolute after:inset-0 after:rounded-3xl"
                    >
                      {p.title}
                    </button>
                  </h3>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-navy/75">{p.summary}</p>
                  {p.highlight && (
                    <p className="mt-auto pt-6">
                      <span className="inline-flex items-center gap-2 rounded-full bg-gold/15 px-3 py-1.5 text-xs font-semibold text-navy">
                        <span aria-hidden>★</span> {p.highlight}
                      </span>
                    </p>
                  )}
                </article>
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
            onClick={close}
            data-lenis-prevent
          >
            <motion.div
              ref={dialogRef}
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
                ref={closeRef}
                type="button"
                onClick={close}
                aria-label="Close project details"
                className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-navy/5 text-navy hover:bg-navy/10 focus-visible:outline-2 focus-visible:outline-navy"
              >
                <span aria-hidden>✕</span>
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
                <p className="mt-6 inline-flex rounded-full bg-gold/15 px-4 py-2 text-sm font-semibold text-navy">
                  <span aria-hidden>★&nbsp;</span>
                  {current.highlight}
                </p>
              )}
              <a
                href="#quote"
                onClick={() => setActive(null)}
                className="mt-8 flex w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy items-center justify-center rounded-full bg-navy px-6 py-4 font-semibold text-white transition-colors hover:bg-navy-deep"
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
