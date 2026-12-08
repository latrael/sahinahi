export function SahiIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" aria-label="Sahi" role="img">
      <circle cx="10" cy="10" r="10" fill="var(--sahi)" />
      <path d="M5.8 10.3l2.8 2.8 5.6-6" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function NahiIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" aria-label="Nahi" role="img">
      <circle cx="10" cy="10" r="10" fill="var(--nahi)" />
      <path d="M6.6 6.6l6.8 6.8M13.4 6.6l-6.8 6.8" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function EmptyIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" aria-hidden>
      <circle cx="10" cy="10" r="9" fill="none" stroke="#cfcfcf" strokeWidth="2" strokeDasharray="3 3" />
    </svg>
  );
}

export function VerdictIcon({ pct, size }: { pct: number | null; size?: number }) {
  if (pct === null) return <EmptyIcon size={size} />;
  return pct >= 60 ? <SahiIcon size={size} /> : <NahiIcon size={size} />;
}

export function StarSeal({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" aria-hidden>
      <path
        d="M10 1.5l2.4 2 3.1-.3.8 3 2.7 1.6-1.2 2.9 1.2 2.9-2.7 1.6-.8 3-3.1-.3-2.4 2-2.4-2-3.1.3-.8-3L1 13.6l1.2-2.9L1 7.8l2.7-1.6.8-3 3.1.3z"
        fill="currentColor"
        opacity=".28"
      />
      <path d="M6.3 10.2l2.5 2.5 4.9-5.2" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SearchIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden>
      <circle cx="8.5" cy="8.5" r="6" stroke="currentColor" strokeWidth="1.8" />
      <path d="M13 13l4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
