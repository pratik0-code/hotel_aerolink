export function BrandMark() {
  return (
    <a href="#hero" className="brand-mark" aria-label="Hotel Aerolink Kathmandu Home">
      <svg className="brand-icon" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        {/* Himalayan horizon & twin ridge lines */}
        <path d="M4 23H28" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
        <path
          d="M5.5 20L12.5 11.5L17.2 17L21 12.8L26.5 20"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Subtle crescent & sun crest inspired by Himalayan skies */}
        <path
          d="M15 7.2C16.2 8.2 17.8 8.2 19 7.2"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <circle cx="24" cy="8.5" r="1.4" fill="currentColor" />
      </svg>
      <span className="brand-text">
        <span className="brand-name">Airport</span>
        <span className="brand-sub">Aerolink Hotel</span>
      </span>
    </a>
  );
}
