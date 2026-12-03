export function BrandMark() {
  return (
    <a href="#hero" className="brand-mark" aria-label="Hotel Aerolink Home">
      <svg className="brand-icon" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M4 22H28" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        <path
          d="M7 18C10.5 11 16 8 25 8"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <circle cx="24" cy="14" r="1.6" fill="currentColor" />
      </svg>
      <span className="brand-text">
        <span className="brand-name">Aerolink</span>
        <span className="brand-sub">Hotel &amp; Sanctuary</span>
      </span>
    </a>
  );
}
