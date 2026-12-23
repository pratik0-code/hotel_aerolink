'use client';

import Link from 'next/link';
import { FormEvent, useState } from 'react';
import { HOTEL_LOCATION, resolveGoogleMapsExternalUrl } from '@/data/hotel';
import { BrandMark } from './BrandMark';

const SOCIAL_LINKS = {
  facebook: 'https://www.facebook.com/share/1FgiS9dkYG/?mibextid=wwXIfr',
  tiktok: 'https://www.tiktok.com/@airportaerolink?_r=1',
};

export function Footer() {
  const [email, setEmail] = useState('');
  const [feedback, setFeedback] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const mapUrl = resolveGoogleMapsExternalUrl(
    HOTEL_LOCATION.googleMapsLink,
    HOTEL_LOCATION.googleMapsEmbedUrl
  );

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);
    setFeedback('');

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await response.json();
      if (response.ok) {
        setFeedback(data.message);
        setEmail('');
      } else {
        setFeedback(data.error || 'Unable to subscribe.');
      }
    } catch {
      setFeedback('Unable to subscribe right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="site-footer" id="contact">
      <div className="container">
        <div className="footer-grid">
          <div>
            <BrandMark />
            <p className="footer-brand-desc">
              Warm Nepalese hospitality at Sinamangal Terminal Link 01, Kathmandu—steps from
              Tribhuvan International Airport.
            </p>
            <div className="footer-social" aria-label="Social media links">
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hotel Aerolink on Facebook"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                  <path
                    fill="currentColor"
                    d="M13.5 21v-7.2h2.4l.36-2.8H13.5V9.2c0-.81.23-1.36 1.39-1.36h1.49V5.33c-.26-.03-1.15-.11-2.18-.11-2.16 0-3.64 1.32-3.64 3.74V11H8.1v2.8h2.46V21h2.94Z"
                  />
                </svg>
                <span>Facebook</span>
              </a>
              <a
                href={SOCIAL_LINKS.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hotel Aerolink on TikTok"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                  <path
                    fill="currentColor"
                    d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48Z"
                  />
                </svg>
                <span>TikTok</span>
              </a>
            </div>
          </div>

          <div>
            <h3 className="footer-heading">Explore</h3>
            <ul className="footer-list">
              <li>
                <a href="#rooms">Rooms</a>
              </li>
              <li>
                <a href="#restro-cafe-bar">Restro, Cafe &amp; Bar</a>
              </li>
              <li>
                <a href="#gallery">Gallery</a>
              </li>
              <li>
                <a href="#location">Location</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Concierge</h3>
            <ul className="footer-list">
              <li>
                {mapUrl ? (
                  <a href={mapUrl} target="_blank" rel="noopener noreferrer">
                    {HOTEL_LOCATION.address}
                  </a>
                ) : (
                  <a href="#location">{HOTEL_LOCATION.address}</a>
                )}
              </li>
              <li>
                <a href="mailto:namaste@hotelaerolink.com">namaste@hotelaerolink.com</a>
              </li>
              <li>
                <a href="tel:+97715550194">+977 1 555 0194</a>
              </li>
              <li>24-Hour Flight &amp; Mountain Desk</li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Private Dispatch</h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
              Seasonal offers and direct corporate transit privileges, sent sparingly.
            </p>
            <form className="newsletter-form" onSubmit={handleSubmit}>
              <label htmlFor="newsletterEmail" className="sr-only">
                Email address
              </label>
              <input
                type="email"
                id="newsletterEmail"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" disabled={submitting}>
                {submitting ? '...' : 'Join'}
              </button>
            </form>
            <p className="newsletter-feedback" aria-live="polite">
              {feedback}
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} Hotel Aerolink · Kathmandu, Nepal.</span>
          <span>
            Atithi Devo Bhava · Himalayan Sanctuary ·{' '}
            <Link href="/admin" className="footer-admin-link">
              Admin
            </Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
