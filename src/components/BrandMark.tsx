export function BrandMark() {
  return (
    <a href="#hero" className="brand-mark" aria-label="Hotel Aerolink Kathmandu Home">
      <svg className="brand-icon" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        {/* Minimalist airplane ascending over the hills */}
        <path
          d="M26.5 5.2L21.8 7.2L16.5 4.6L15.4 5.5L19.4 8.8L16.5 10.4L14.6 9.4L13.8 10.1L15.6 11.4L16.1 13.2L16.9 12.6L17.3 11.2L20.2 9.8L21.8 14.2L23 13.4L22.2 8.6L26.5 5.2Z"
          fill="currentColor"
        />
        {/* Minimalist Himalayan hill ridge & horizon */}
        <path
          d="M5.5 23.5L12 16L17 21L21.5 17.5L26.5 23.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M4 26H28"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
      <span className="brand-text">
        <span className="brand-name">Airport</span>
        <span className="brand-sub">Aerolink Hotel</span>
      </span>
    </a>
  );
}
