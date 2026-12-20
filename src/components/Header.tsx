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
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </nav>

          <div className="header-actions">
            <button type="button" className="header-reserve-btn" onClick={onOpenBooking}>
              Book Now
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
            <a href="#rooms" onClick={() => setMobileOpen(false)}>
              Rooms
            </a>
          </li>
          <li>
            <a href="#restro-cafe-bar" onClick={() => setMobileOpen(false)}>
              Restro, Cafe &amp; Bar
            </a>
          </li>
          <li>
            <a href="#gallery" onClick={() => setMobileOpen(false)}>
              Gallery
            </a>
          </li>
          <li>
            <a href="#location" onClick={() => setMobileOpen(false)}>
              Location
            </a>
          </li>
          <li>
            <a href="#contact" onClick={() => setMobileOpen(false)}>
              Contact
            </a>
          </li>
        </ul>
        <div className="mobile-nav-meta">
          <p>Sinamangal Terminal Link 01, Kathmandu · 4 min from TIA</p>
          <p style={{ marginTop: '0.4rem' }}>namaste@hotelaerolink.com</p>
        </div>
      </div>
    </>
  );
}
