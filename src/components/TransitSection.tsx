'use client';

import { useState } from 'react';
import {
  HOTEL_LOCATION,
  TRANSIT_ROUTES,
  resolveGoogleMapsEmbedUrl,
  resolveGoogleMapsExternalUrl,
} from '@/data/hotel';

export function TransitSection() {
  const [selectedId, setSelectedId] = useState(TRANSIT_ROUTES[0].id);
  const activeRoute = TRANSIT_ROUTES.find((r) => r.id === selectedId) ?? TRANSIT_ROUTES[0];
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
        <div style={{ maxWidth: '660px' }}>
          <span className="eyebrow">Kathmandu Connectivity</span>
          <h2 className="section-title">Effortless arrival, from tarmac to valley.</h2>
          <p className="lead-copy" style={{ marginTop: '1rem' }}>
            Directly linked to Tribhuvan International concourses while shielded from city bustle.
            Select a corridor below to preview your transit connection.
          </p>
        </div>

        <div className="location-grid">
          <div className="transit-list" role="list">
            {TRANSIT_ROUTES.map((route) => {
              const active = route.id === activeRoute.id;
              return (
                <button
                  key={route.id}
                  type="button"
                  className={`transit-item${active ? ' is-active' : ''}`}
                  onClick={() => setSelectedId(route.id)}
                >
                  <span className="transit-time">{route.timeShort}</span>
                  <div>
                    <div className="transit-name">{route.title}</div>
                    <div className="transit-mode">{route.mode}</div>
                  </div>
                  <span className="transit-arrow">{active ? 'Active' : 'View'}</span>
                </button>
              );
            })}
          </div>

          <div className="location-diagram">
            <svg
              viewBox="0 0 460 280"
              width="100%"
              fill="none"
              aria-label="Hotel Aerolink Kathmandu architectural proximity diagram"
            >
              <rect
                x="1"
                y="1"
                width="458"
                height="278"
                rx="4"
                stroke="rgba(245,239,230,0.14)"
              />

              {/* Subtle Himalayan ridge silhouette */}
              <path
                d="M24 94 L82 54 L126 78 L188 38 L244 74 L302 44 L362 76 L412 58 L438 94"
                stroke="rgba(227,197,152,0.16)"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              <path
                d="M42 104 L112 72 L166 94 L228 60 L292 90 L356 64 L424 104"
                stroke="rgba(245,239,230,0.07)"
                strokeWidth="1"
                strokeLinejoin="round"
              />

              <line
                x1="40"
                y1="108"
                x2="420"
                y2="108"
                stroke="rgba(245,239,230,0.08)"
                strokeDasharray="4 4"
              />
              <line x1="40" y1="158" x2="420" y2="158" stroke="rgba(245,239,230,0.18)" />
              <line
                x1="40"
                y1="222"
                x2="420"
                y2="222"
                stroke="rgba(245,239,230,0.08)"
                strokeDasharray="4 4"
              />

              <circle
                cx="110"
                cy="158"
                r="24"
                fill="#9b4331"
                fillOpacity="0.28"
                stroke="#e3c598"
                strokeWidth="1.5"
              />
              <circle cx="110" cy="158" r="6" fill="#f5efe6" />
              <text
                x="110"
                y="204"
                textAnchor="middle"
                fill="#f5efe6"
                fontSize="10.5"
                letterSpacing="2"
                fontFamily="sans-serif"
              >
                AEROLINK · KTM
              </text>

              <path d="M134 158 H332" stroke="#e3c598" strokeWidth="2" />
              <text
                x="233"
                y="145"
                textAnchor="middle"
                fill="#e3c598"
                fontSize="10"
                letterSpacing="1.6"
                fontFamily="sans-serif"
              >
                SKYBRIDGE LINK
              </text>

              <circle
                cx="350"
                cy="158"
                r="18"
                stroke="rgba(245,239,230,0.52)"
                strokeWidth="1.5"
              />
              <circle cx="350" cy="158" r="4" fill="#e3c598" />
              <text
                x="350"
                y="204"
                textAnchor="middle"
                fill="#ada294"
                fontSize="10"
                letterSpacing="1.5"
                fontFamily="sans-serif"
              >
                {activeRoute.nodeLabel}
              </text>
            </svg>

            <div className="diagram-caption">
              <div>
                <strong>{activeRoute.title}</strong>
                <div>{activeRoute.note}</div>
              </div>
              <span style={{ color: '#e3c598', fontWeight: 500 }}>{activeRoute.timeLabel}</span>
            </div>
          </div>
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
