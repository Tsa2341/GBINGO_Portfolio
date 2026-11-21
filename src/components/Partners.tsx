import Image from "next/image";
import type { Partner } from "@/lib/types";

export function Partners({ partners }: { partners: Partner[] }) {
  const loop = [...partners, ...partners, ...partners, ...partners];

  return (
    <section id="partners" className="overflow-hidden border-y border-navy/10 bg-white py-20">
      <p className="mb-12 text-center text-xs font-semibold uppercase tracking-[0.3em] text-muted">
        Trusted by institutions across Rwanda
      </p>
      <div className="marquee relative [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
        <ul className="marquee-track flex w-max items-center gap-6">
          {loop.map((p, i) => (
            <li key={i} aria-hidden={i >= partners.length}>
              <div className="group relative flex h-24 w-48 items-center justify-center rounded-2xl border border-navy/5 bg-white px-6 grayscale transition duration-500 hover:grayscale-0 hover:shadow-lg">
                <div className="relative h-16 w-full">
                  <Image src={p.logo} alt={i < partners.length ? p.name : ""} fill sizes="192px" className="object-contain mix-blend-multiply" />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
