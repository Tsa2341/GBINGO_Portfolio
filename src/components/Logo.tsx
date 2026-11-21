export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <path d="M50 14 A26 26 0 1 0 54 44" fill="none" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" />
      <path d="M44 20 A18 18 0 1 0 47 40" fill="none" stroke="var(--gold)" strokeWidth="5" strokeLinecap="round" />
      <text x="32" y="38" textAnchor="middle" fontFamily="var(--font-display)" fontWeight="800" fontSize="16" fill="var(--gold)">
        GB
      </text>
    </svg>
  );
}
