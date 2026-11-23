export function HeroCtas({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-4 ${className}`}>
      <a
        href="#quote"
        className="group inline-flex items-center gap-3 rounded-full bg-gold px-7 py-4 font-semibold text-navy-deep transition-transform hover:scale-[1.03] active:scale-95"
      >
        Request a quote
        <span aria-hidden className="transition-transform group-hover:translate-x-1">
          →
        </span>
      </a>
      <a
        href="#projects"
        className="inline-flex items-center rounded-full border border-white/20 px-7 py-4 font-semibold text-white transition-colors hover:bg-white/10"
      >
        See our work
      </a>
    </div>
  );
}
