'use client';

import { useEffect, useState } from 'react';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  onOpenBooking: () => void;
}

export function Header({ onOpenBooking }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header className={`site-header${isScrolled ? ' is-scrolled' : ''}`}>
        <div className="container header-inner">
          <BrandMark />

          <nav aria-label="Primary Navigation">
            <ul className="nav-links">
              <li>
                <a href="#ethos">Architecture</a>
              </li>
              <li>
                <a href="#rooms">Sanctuaries</a>
              </li>
              <li>
                <a href="#experiences">Dining &amp; Spa</a>
              </li>
              <li>
                <a href="#location">Transit</a>
              </li>
              <li>
                <a href="#contact">Concierge</a>
              </li>
            </ul>
          </nav>

          <div className="header-actions">
            <button type="button" className="header-reserve-btn" onClick={onOpenBooking}>
              Reserve Stay
            </button>
            <button
              type="button"
              className="mobile-menu-toggle"
              aria-label={mobileOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-nav-overlay${mobileOpen ? ' is-open' : ''}`} aria-hidden={!mobileOpen}>
        <ul className="mobile-nav-list">
          <li>
            <a href="#ethos" onClick={() => setMobileOpen(false)}>
              Architecture
            </a>
          </li>
          <li>
            <a href="#rooms" onClick={() => setMobileOpen(false)}>
              Sanctuaries
            </a>
          </li>
          <li>
            <a href="#experiences" onClick={() => setMobileOpen(false)}>
              Dining &amp; Spa
            </a>
          </li>
          <li>
            <a href="#location" onClick={() => setMobileOpen(false)}>
              Transit &amp; Location
            </a>
          </li>
          <li>
            <a href="#contact" onClick={() => setMobileOpen(false)}>
              Concierge
            </a>
          </li>
        </ul>
        <div className="mobile-nav-meta">
          <p>Terminal Link Boulevard 01 · 4 min from International Departures</p>
          <p style={{ marginTop: '0.4rem' }}>concierge@hotelaerolink.com</p>
        </div>
      </div>
    </>
  );
}
