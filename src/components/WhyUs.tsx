import { Reveal } from "./Reveal";

export function WhyUs({ advantages }: { advantages: string[] }) {
  return (
    <section aria-labelledby="why-heading" className="bg-paper py-28 md:py-36">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 md:grid-cols-[1fr_1.4fr] md:px-8">
        <div className="md:sticky md:top-32 md:self-start">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted">Why G.BINGO</p>
          <h2 id="why-heading" className="mt-6 font-display text-[clamp(2.25rem,4.5vw,4rem)] font-semibold leading-[1.02] tracking-tight text-navy">
            The supplier you don’t have to chase.
          </h2>
        </div>
        <ol className="space-y-4">
          {advantages.map((a, i) => (
            <li key={a}>
              <Reveal
                delay={i * 0.06}
                className="group flex items-center gap-6 rounded-3xl border border-navy/10 bg-white p-6 transition-colors duration-500 hover:bg-navy md:p-8"
              >
                <span className="font-display text-3xl font-semibold text-gold">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-display text-xl font-medium text-navy transition-colors duration-500 group-hover:text-white md:text-2xl">
                  {a}
                </span>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
