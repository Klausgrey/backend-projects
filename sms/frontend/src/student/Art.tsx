/* Hand-drawn style illustrations for the student area. */
export function CapArt({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 190" aria-hidden="true">
      <g fill="#fff" opacity=".9">
        <path d="M30 34l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" />
        <path d="M172 20l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" />
        <circle cx="160" cy="70" r="3" />
      </g>
      <rect x="44" y="132" width="120" height="22" rx="6" fill="#f6a066" />
      <rect x="52" y="112" width="104" height="22" rx="6" fill="#1f1d2b" />
      <rect x="40" y="150" width="128" height="24" rx="7" fill="#e7e6fc" />
      <path d="M60 120h70M58 162h90" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".7" />
      <path d="M104 40l70 26-70 26-70-26z" fill="#2c2b33" />
      <path d="M68 80v20c0 8 16 14 36 14s36-6 36-14V80l-36 13z" fill="#3c3a46" />
      <path d="M170 66v34" stroke="#ffd65a" strokeWidth="4" strokeLinecap="round" />
      <circle cx="170" cy="104" r="7" fill="#ffd65a" />
      <path d="M104 52l9 18 20 2-15 13 5 19-19-10-18 10 4-19-15-13 20-2z" fill="#f6a066" transform="translate(0 -14) scale(.5) translate(104 30)" />
    </svg>
  );
}

export function BookArt() {
  return (
    <svg viewBox="0 0 120 100" aria-hidden="true">
      <path d="M10 30l50-18 50 18-50 20z" fill="#1f1d2b" opacity=".25" />
      <path d="M16 34l44 14v42L16 76z" fill="#e7e6fc" />
      <path d="M104 34L60 48v42l44-14z" fill="#b9b7f6" />
      <path d="M22 40l32 10M22 50l32 10M22 60l32 10" stroke="#6360db" strokeWidth="3" strokeLinecap="round" opacity=".6" />
      <rect x="66" y="56" width="26" height="12" rx="3" fill="#f6a066" transform="rotate(-18 79 62)" />
      <path d="M96 12l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#ffd65a" />
    </svg>
  );
}

export function Swirl({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 200" aria-hidden="true">
      <path d="M20 150c40-90 120-40 90 10s-90 10-40-60 140-60 120 20" fill="none" stroke="#fff" strokeWidth="18" strokeLinecap="round" />
    </svg>
  );
}
