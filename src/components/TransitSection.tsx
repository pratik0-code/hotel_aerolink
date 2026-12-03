'use client';

import { useState } from 'react';
import { TRANSIT_ROUTES } from '@/data/hotel';

export function TransitSection() {
  const [selectedId, setSelectedId] = useState(TRANSIT_ROUTES[0].id);
  const activeRoute = TRANSIT_ROUTES.find((r) => r.id === selectedId) ?? TRANSIT_ROUTES[0];

  return (
    <section className="location-section" id="location">
      <div className="container">
        <div style={{ maxWidth: '640px' }}>
          <span className="eyebrow">Connectivity</span>
          <h2 className="section-title">Effortless arrival, zero transfer anxiety.</h2>
          <p className="lead-copy" style={{ marginTop: '1rem' }}>
            Directly linked to international concourses while shielded from terminal bustle. Select
            a destination below to preview your transit corridor.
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
              aria-label="Hotel Aerolink architectural proximity diagram"
            >
              <rect
                x="1"
                y="1"
                width="458"
                height="278"
                rx="4"
                stroke="rgba(244,241,234,0.12)"
              />
              <line
                x1="40"
                y1="70"
                x2="420"
                y2="70"
                stroke="rgba(244,241,234,0.08)"
                strokeDasharray="4 4"
              />
              <line x1="40" y1="140" x2="420" y2="140" stroke="rgba(244,241,234,0.18)" />
              <line
                x1="40"
                y1="210"
                x2="420"
                y2="210"
                stroke="rgba(244,241,234,0.08)"
                strokeDasharray="4 4"
              />

              <circle
                cx="110"
                cy="140"
                r="24"
                fill="#9c7e54"
                fillOpacity="0.2"
                stroke="#cbb089"
                strokeWidth="1.5"
              />
              <circle cx="110" cy="140" r="6" fill="#f4f1ea" />
              <text
                x="110"
                y="186"
                textAnchor="middle"
                fill="#f4f1ea"
                fontSize="11"
                letterSpacing="2"
                fontFamily="sans-serif"
              >
                AEROLINK
              </text>

              <path d="M134 140 H332" stroke="#cbb089" strokeWidth="2" />
              <text
                x="233"
                y="128"
                textAnchor="middle"
                fill="#cbb089"
                fontSize="10"
                letterSpacing="1.5"
                fontFamily="sans-serif"
              >
                SKYBRIDGE LINK
              </text>

              <circle
                cx="350"
                cy="140"
                r="18"
                stroke="rgba(244,241,234,0.5)"
                strokeWidth="1.5"
              />
              <circle cx="350" cy="140" r="4" fill="#cbb089" />
              <text
                x="350"
                y="186"
                textAnchor="middle"
                fill="#a69f94"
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
              <span style={{ color: '#e4d4ba', fontWeight: 500 }}>{activeRoute.timeLabel}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
