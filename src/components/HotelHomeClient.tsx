'use client';

import Image from 'next/image';
import { FormEvent, useEffect, useState } from 'react';
import { ROOM_LIST, RoomKey, addDays, toDateInputValue } from '@/data/hotel';
import { BookingDrawer, BookingPrefill } from './BookingDrawer';
import { Footer } from './Footer';
import { GallerySection } from './GallerySection';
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
        {/* Hero Section */}
        <section className="hero" id="hero">
          <div className="hero-media">
            <Image
              src="/images/hero-suite.jpg"
              alt="Hotel Aerolink Kathmandu corner suite with warm cove lighting, lounge seating, and valley skyline windows"
              fill
              priority
              sizes="100vw"
            />
          </div>
          <div className="hero-scrim" aria-hidden="true" />

          <div className="container hero-content">
            <div className="hero-copy">
              <span className="eyebrow">
                Kathmandu · <span className="nepali-script">नमस्ते</span> · Quiet Sanctuary
              </span>
              <h1 className="hero-title">
                Stillness beneath <em>the Himalayas.</em>
              </h1>
              <p className="hero-subtitle">
                A Nepalese architectural sanctuary steps from Tribhuvan International
                Departures—crafted in hand-troweled lime plaster, smoked Himalayan oak, and
                triple-glazed calm.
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
                  {ROOM_LIST.map((item) => (
                    <option key={item.key} value={item.key}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>
              <button type="submit" className="btn btn-primary">
                Check Availability
              </button>
            </form>
          </div>
        </section>

        <div className="dhaka-band" aria-hidden="true" />

        {/* Philosophy & Architecture */}
        <section className="ethos-section" id="ethos">
          <div className="container ethos-grid">
            <div>
              <span className="eyebrow">
                <span className="nepali-script">अतिथि देवो भव</span> · The Philosophy
              </span>
              <h2 className="ethos-quote">
                Rooted in Nepalese warmth, built to dissolve the friction of travel—
                <span>leaving only alpine light, silence, and unhurried rest.</span>
              </h2>
            </div>

            <div className="ethos-details">
              <p className="lead-copy">
                Guided by the Sanskrit ethos <em>Atithi Devo Bhava</em>—where every guest is honored
                as sacred—Hotel Aerolink turns a Kathmandu transit or Himalayan gateway stay into a
                deliberate pause with warm limestone, Ilam tea rituals, and private skybridge access.
              </p>

              <div className="ethos-metrics">
                <div>
                  <div className="metric-value">04 min</div>
                  <p className="metric-label">
                    Private electric shuttle or covered skybridge to TIA International
                  </p>
                </div>
                <div>
                  <div className="metric-value">38 dB</div>
                  <p className="metric-label">
                    Triple-glazed acoustic envelope for whisper-quiet valley sleep
                  </p>
                </div>
                <div>
                  <div className="metric-value">24 hr</div>
                  <p className="metric-label">
                    Flight-aligned check-in with warm Ilam tea &amp; lokta welcome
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

        {/* Restro, Cafe & Bar */}
        <section className="experiences-section" id="restro-cafe-bar">
          <div className="container">
            <div className="experience-row">
              <div className="experience-media">
                <Image
                  src="/images/restro-cafe-bar.jpg"
                  alt="Hotel Aerolink Restro, Cafe and Bar with crystal chandelier, dining tables, lounge seating, and bar counter"
                  fill
                  sizes="(max-width: 860px) 100vw, 50vw"
                />
              </div>
              <div className="experience-content">
                <span className="eyebrow">All-Day Restro · Specialty Cafe · Evening Bar</span>
                <h2 className="section-title">Restro, Cafe &amp; Bar</h2>
                <p className="lead-copy" style={{ marginTop: '1.15rem' }}>
                  One warm, unified gathering space for every hour of your stay—from early-morning
                  single-estate Ilam teas and espresso at the cafe counter, to seasonal Nepalese and
                  continental plates from our kitchen, to craft cocktails at the evening bar.
                </p>

                <dl className="experience-hours">
                  <div>
                    <dt>Restro &amp; Cafe</dt>
                    <dd>04:30 – 01:00 Daily</dd>
                  </div>
                  <div>
                    <dt>Bar &amp; In-Room</dt>
                    <dd>11:00 – 01:00 · Room Delivery</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        <GallerySection />
        <TransitSection />
        <TestimonialsSection />
        <div className="dhaka-band" aria-hidden="true" />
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
