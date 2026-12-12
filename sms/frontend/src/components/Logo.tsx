/** Ìwé mark: an open book (ìwé is Yoruba for book or paper) with an orange dot over the spine,
    so the mark reads as a lowercase i above a book, or a reader bent over the pages. */
export function LogoMark({ size = 44 }: { size?: number }) {
  return (
    <svg className="logo-mark" width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" rx="14" fill="#1f1d2b" />
      <path className="pg-l" d="M8 18.5c5.5-2.6 11-2 15 1.6V36c-4-3-9.5-3.6-15-1.4z" fill="#b9b7f6" />
      <path className="pg-r" d="M40 18.5c-5.5-2.6-11-2-15 1.6V36c4-3 9.5-3.6 15-1.4z" fill="#ffffff" />
      <circle className="dot" cx="24" cy="11" r="3.6" fill="#f6a066" />
    </svg>
  );
}

export function Logo({ size = 44 }: { size?: number }) {
  return (
    <span className="logo">
      <LogoMark size={size} />
      <span className="logo-word" lang="yo">ìwé</span>
    </span>
  );
}
