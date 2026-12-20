'use client';

import {
  HOTEL_LOCATION,
  resolveGoogleMapsEmbedUrl,
  resolveGoogleMapsExternalUrl,
} from '@/data/hotel';

export function TransitSection() {
  const mapEmbedUrl = resolveGoogleMapsEmbedUrl(
    HOTEL_LOCATION.googleMapsLink,
    HOTEL_LOCATION.googleMapsEmbedUrl
  );
  const mapExternalUrl = resolveGoogleMapsExternalUrl(
    HOTEL_LOCATION.googleMapsLink,
    HOTEL_LOCATION.googleMapsEmbedUrl
  );
  const hasShortLinkOnly = Boolean(HOTEL_LOCATION.googleMapsLink.trim()) && !mapEmbedUrl;

  return (
    <section className="location-section" id="location">
      <div className="container">
        <div style={{ maxWidth: '660px', marginBottom: '2rem' }}>
          <span className="eyebrow">Location</span>
          <h2 className="section-title">Find Hotel Aerolink in Kathmandu.</h2>
          <p className="lead-copy" style={{ marginTop: '1rem' }}>
            Conveniently located at {HOTEL_LOCATION.address}, minutes from Tribhuvan International
            Airport.
          </p>
        </div>

        <div className="location-map-card" aria-label="Hotel Aerolink interactive location map">
          <div className="location-map-header">
            <div>
              <span className="eyebrow">Exact Location</span>
              <h3 className="location-map-title">{HOTEL_LOCATION.name}</h3>
              <p className="location-map-address">{HOTEL_LOCATION.address}</p>
            </div>
            {mapExternalUrl && (
              <a
                href={mapExternalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="location-map-link"
              >
                Open in Google Maps
              </a>
            )}
          </div>

          {mapEmbedUrl ? (
            <div className="location-map-frame">
              <iframe
                src={mapEmbedUrl}
                title={`${HOTEL_LOCATION.name} Google Map`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="location-map-placeholder">
              <p>
                {hasShortLinkOnly
                  ? 'Short Google Maps links (maps.app.goo.gl) open in a new tab via the button above, but cannot be embedded directly in an iframe. Paste your Google Maps “Embed a map” URL into googleMapsEmbedUrl (or a full google.com/maps/place/... URL into googleMapsLink) inside src/data/hotel.ts to display the full interactive map here.'
                  : 'Paste your Google Maps link into HOTEL_LOCATION in src/data/hotel.ts to display the full interactive map of the hotel here.'}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
