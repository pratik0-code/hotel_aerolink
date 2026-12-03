'use client';

import { FormEvent, useState } from 'react';
import { BrandMark } from './BrandMark';

export function Footer() {
  const [email, setEmail] = useState('');
  const [feedback, setFeedback] = useState('');
  const [submitting, setSubmitting] = useState(false);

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
              A calm architectural hospitality sanctuary located at Terminal Link Boulevard 01.
              Designed for effortless international arrivals and departures.
            </p>
          </div>

          <div>
            <h3 className="footer-heading">Explore</h3>
            <ul className="footer-list">
              <li>
                <a href="#ethos">Architecture</a>
              </li>
              <li>
                <a href="#rooms">Sanctuaries</a>
              </li>
              <li>
                <a href="#experiences">Aura Dining</a>
              </li>
              <li>
                <a href="#experiences">Thermal Spa</a>
              </li>
              <li>
                <a href="#location">Terminal Access</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Concierge</h3>
            <ul className="footer-list">
              <li>Terminal Link Boulevard 01</li>
              <li>
                <a href="mailto:concierge@hotelaerolink.com">concierge@hotelaerolink.com</a>
              </li>
              <li>
                <a href="tel:+18005550194">+1 (800) 555-0194</a>
              </li>
              <li>24-Hour Flight Desk</li>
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
          <span>&copy; {new Date().getFullYear()} Hotel Aerolink. All rights reserved.</span>
          <span>Minimalist Sanctuary · Next.js + Node API ready</span>
        </div>
      </div>
    </footer>
  );
}
