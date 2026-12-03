'use client';

import Image from 'next/image';
import { FormEvent, useEffect, useState } from 'react';
import { RoomKey, addDays, toDateInputValue } from '@/data/hotel';
import { BookingDrawer, BookingPrefill } from './BookingDrawer';
import { Footer } from './Footer';
import { Header } from './Header';
import { RoomModal } from './RoomModal';
import { RoomsSection } from './RoomsSection';
import { TestimonialsSection } from './TestimonialsSection';
import { TransitSection } from './TransitSection';

export function HotelHomeClient() {
  const today = toDateInputValue(new Date());
  const tomorrow = toDateInputValue(addDays(new Date(), 1));

  // Hero quick booking bar state
  const [heroCheckIn, setHeroCheckIn] = useState(today);
  const [heroCheckOut, setHeroCheckOut] = useState(tomorrow);
  const [heroGuests, setHeroGuests] = useState('2');
  const [heroRoomKey, setHeroRoomKey] = useState<RoomKey>('sanctuary');

  // Modals & Drawer state
  const [detailRoomKey, setDetailRoomKey] = useState<RoomKey | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerPrefill, setDrawerPrefill] = useState<BookingPrefill>({
    checkIn: today,
    checkOut: tomorrow,
    guests: '2',
    roomKey: 'sanctuary',
  });

  const anyOverlayOpen = detailRoomKey !== null || drawerOpen;

  useEffect(() => {
    document.body.style.overflow = anyOverlayOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [anyOverlayOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDetailRoomKey(null);
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleHeroCheckInChange = (nextIn: string) => {
    setHeroCheckIn(nextIn);
    if (nextIn && (!heroCheckOut || heroCheckOut <= nextIn)) {
      setHeroCheckOut(toDateInputValue(addDays(new Date(`${nextIn}T00:00:00`), 1)));
    }
  };

  const openBookingWith = (partial?: Partial<BookingPrefill>) => {
    setDetailRoomKey(null);
    setDrawerPrefill({
      checkIn: partial?.checkIn ?? heroCheckIn,
      checkOut: partial?.checkOut ?? heroCheckOut,
      guests: partial?.guests ?? heroGuests,
      roomKey: partial?.roomKey ?? heroRoomKey,
    });
    setDrawerOpen(true);
  };

  const handleHeroSubmit = (e: FormEvent) => {
    e.preventDefault();
    openBookingWith({
      checkIn: heroCheckIn,
      checkOut: heroCheckOut,
      guests: heroGuests,
      roomKey: heroRoomKey,
    });
  };

  const minCheckout = heroCheckIn
    ? toDateInputValue(addDays(new Date(`${heroCheckIn}T00:00:00`), 1))
    : tomorrow;

  return (
    <>
      <Header onOpenBooking={() => openBookingWith()} />

      <main>
        {/* Hero Section (PROXY IMAGE: public/images/hero-lobby.jpg) */}
        <section className="hero" id="hero">
          <div className="hero-media">
            <Image
              src="/images/hero-lobby.jpg"
              alt="Hotel Aerolink minimalist travertine lobby and soaring glass atrium at twilight"
              fill
              priority
              sizes="100vw"
            />
          </div>
          <div className="hero-scrim" aria-hidden="true" />

          <div className="container hero-content">
            <div className="hero-copy">
              <span className="eyebrow">Terminal Corridor · Quiet Sanctuary</span>
              <h1 className="hero-title">
                Stillness between <em>horizons.</em>
              </h1>
              <p className="hero-subtitle">
                An architectural sanctuary steps from international departures—crafted in honed
                travertine, smoked oak, and triple-glazed acoustic calm.
              </p>
            </div>

            <form
              className="booking-bar"
              onSubmit={handleHeroSubmit}
              aria-label="Quick availability check"
            >
              <div className="booking-field">
                <label htmlFor="heroCheckIn">Check-In</label>
                <input
                  type="date"
                  id="heroCheckIn"
                  min={today}
                  value={heroCheckIn}
                  onChange={(e) => handleHeroCheckInChange(e.target.value)}
                  required
                />
              </div>
              <div className="booking-field">
                <label htmlFor="heroCheckOut">Check-Out</label>
                <input
                  type="date"
                  id="heroCheckOut"
                  min={minCheckout}
                  value={heroCheckOut}
                  onChange={(e) => setHeroCheckOut(e.target.value)}
                  required
                />
              </div>
              <div className="booking-field">
                <label htmlFor="heroGuests">Guests</label>
                <select
                  id="heroGuests"
                  value={heroGuests}
                  onChange={(e) => setHeroGuests(e.target.value)}
                >
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="3">3 Guests</option>
                  <option value="4">4 Guests</option>
                </select>
              </div>
              <div className="booking-field">
                <label htmlFor="heroRoomType">Sanctuary</label>
                <select
                  id="heroRoomType"
                  value={heroRoomKey}
                  onChange={(e) => setHeroRoomKey(e.target.value as RoomKey)}
                >
                  <option value="sanctuary">Sanctuary King</option>
                  <option value="horizon">Horizon Suite</option>
                  <option value="atelier">Atelier Corner</option>
                </select>
              </div>
              <button type="submit" className="btn btn-primary">
                Check Availability
              </button>
            </form>
          </div>
        </section>

        {/* Philosophy & Architecture */}
        <section className="ethos-section" id="ethos">
          <div className="container ethos-grid">
            <div>
              <span className="eyebrow">The Philosophy</span>
              <h2 className="ethos-quote">
                Designed to dissolve the friction of travel—
                <span>leaving only light, silence, and unhurried rest.</span>
              </h2>
            </div>

            <div className="ethos-details">
              <p className="lead-copy">
                Most transit hotels ask you to compromise. Hotel Aerolink was conceived as a
                deliberate pause: natural limestone corridors, circadian lighting calibrated to
                long-haul recovery, and private skybridge access directly to your gate.
              </p>

              <div className="ethos-metrics">
                <div>
                  <div className="metric-value">04 min</div>
                  <p className="metric-label">
                    Private electric shuttle or covered skybridge to Terminal 1
                  </p>
                </div>
                <div>
                  <div className="metric-value">38 dB</div>
                  <p className="metric-label">
                    Triple-glazed acoustic envelope for whisper-quiet sleep
                  </p>
                </div>
                <div>
                  <div className="metric-value">24 hr</div>
                  <p className="metric-label">
                    Flexible flight-aligned check-in and all-hour dining
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Accommodations */}
        <RoomsSection
          onSelectRoomDetail={(key) => setDetailRoomKey(key)}
          onSelectBookRoom={(key) => openBookingWith({ roomKey: key })}
        />

        {/* Dining & Wellness (PROXY IMAGES: dining-lounge.jpg & wellness-spa.jpg) */}
        <section className="experiences-section" id="experiences">
          <div className="container">
            <div className="experience-row">
              <div className="experience-media">
                <Image
                  src="/images/dining-lounge.jpg"
                  alt="Aura Dining & Lounge minimalist walnut tables and warm evening lighting"
                  fill
                  sizes="(max-width: 860px) 100vw, 50vw"
                />
              </div>
              <div className="experience-content">
                <span className="eyebrow">Culinary &amp; Lounge</span>
                <h2 className="section-title">Aura Dining &amp; Sky Bar</h2>
                <p className="lead-copy" style={{ marginTop: '1.15rem' }}>
                  Seasonal, ingredient-led plates served from first light until the final midnight
                  arrival. Pair single-origin pour-overs at dawn with botanical infusions and aged
                  vintages above the tarmac glow.
                </p>

                <dl className="experience-hours">
                  <div>
                    <dt>All-Day Dining</dt>
                    <dd>05:00 – 01:00 Daily</dd>
                  </div>
                  <div>
                    <dt>In-Room Service</dt>
                    <dd>24 Hours · 20-Min Delivery</dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="experience-row is-reversed">
              <div className="experience-media">
                <Image
                  src="/images/wellness-spa.jpg"
                  alt="The Thermal Sanctuary quiet indoor limestone reflection pool"
                  fill
                  sizes="(max-width: 860px) 100vw, 50vw"
                />
              </div>
              <div className="experience-content">
                <span className="eyebrow">Restorative Wellness</span>
                <h2 className="section-title">The Thermal Sanctuary</h2>
                <p className="lead-copy" style={{ marginTop: '1.15rem' }}>
                  Reset your internal clock beneath diffused skylight. Our serene limestone
                  reflection pool, dry cedar sauna, and jet-lag lymphatic treatments are reserved
                  exclusively for in-house guests.
                </p>

                <dl className="experience-hours">
                  <div>
                    <dt>Thermal Pool &amp; Sauna</dt>
                    <dd>06:00 – 23:00 Daily</dd>
                  </div>
                  <div>
                    <dt>Express Flight Reset</dt>
                    <dd>45-Min Guided Recovery</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        <TransitSection />
        <TestimonialsSection />
      </main>

      <Footer />

      <div
        className={`modal-backdrop${anyOverlayOpen ? ' is-open' : ''}`}
        onClick={() => {
          setDetailRoomKey(null);
          setDrawerOpen(false);
        }}
      />

      <RoomModal
        roomKey={detailRoomKey}
        onClose={() => setDetailRoomKey(null)}
        onReserve={(key) => openBookingWith({ roomKey: key })}
      />

      <BookingDrawer
        isOpen={drawerOpen}
        prefill={drawerPrefill}
        onClose={() => setDrawerOpen(false)}
      />
    </>
  );
}
