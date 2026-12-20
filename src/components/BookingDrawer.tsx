'use client';

import { FormEvent, useEffect, useState } from 'react';
import {
  ROOMS,
  ROOM_LIST,
  RoomKey,
  addDays,
  calculateNights,
  formatCurrency,
  toDateInputValue,
} from '@/data/hotel';
import type { RoomUnit } from '@/lib/hotelStore';

export interface BookingPrefill {
  checkIn: string;
  checkOut: string;
  guests: string;
  roomKey: RoomKey;
  preferredUnit?: string;
}

interface BookingDrawerProps {
  isOpen: boolean;
  prefill: BookingPrefill;
  roomUnits: RoomUnit[];
  onClose: () => void;
  onReservationCreated?: () => void;
}

interface ConfirmationState {
  referenceCode: string;
  roomName: string;
  preferredUnit?: string | null;
  checkIn: string;
  checkOut: string;
  nights: number;
  total: number;
  guestName: string;
  guestEmail: string;
}

export function BookingDrawer({
  isOpen,
  prefill,
  roomUnits,
  onClose,
  onReservationCreated,
}: BookingDrawerProps) {
  const [checkIn, setCheckIn] = useState(prefill.checkIn);
  const [checkOut, setCheckOut] = useState(prefill.checkOut);
  const [guests, setGuests] = useState(prefill.guests);
  const [roomKey, setRoomKey] = useState<RoomKey>(prefill.roomKey);
  const [preferredUnit, setPreferredUnit] = useState(prefill.preferredUnit ?? '');
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [flightNumber, setFlightNumber] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmation, setConfirmation] = useState<ConfirmationState | null>(null);

  useEffect(() => {
    setCheckIn(prefill.checkIn);
    setCheckOut(prefill.checkOut);
    setGuests(prefill.guests);
    setRoomKey(prefill.roomKey);
    setPreferredUnit(prefill.preferredUnit ?? '');
    setConfirmation(null);
    setErrorMsg('');
  }, [prefill, isOpen]);

  const handleCheckInChange = (nextIn: string) => {
    setCheckIn(nextIn);
    if (nextIn && (!checkOut || checkOut <= nextIn)) {
      const nextMinOut = toDateInputValue(addDays(new Date(`${nextIn}T00:00:00`), 1));
      setCheckOut(nextMinOut);
    }
  };

  const room = ROOMS[roomKey] ?? ROOMS.standard;
  const tierUnits = roomUnits.filter((u) => u.roomKey === room.key);
  const availableTierUnits = tierUnits.filter((u) => u.status === 'available');
  const nights = calculateNights(checkIn, checkOut);
  const total = room.price * nights;

  const minToday = toDateInputValue(new Date());
  const minCheckout = checkIn
    ? toDateInputValue(addDays(new Date(`${checkIn}T00:00:00`), 1))
    : toDateInputValue(addDays(new Date(), 1));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg('');

    try {
      const response = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          checkIn,
          checkOut,
          roomKey,
          preferredUnit: preferredUnit || undefined,
          guests,
          guestName,
          guestEmail,
          flightNumber,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setErrorMsg(data.error || 'Unable to submit reservation request.');
        return;
      }

      setConfirmation(data);
      onReservationCreated?.();
    } catch {
      setErrorMsg('Network error while submitting your reservation.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <aside
      className={`booking-drawer${isOpen ? ' is-open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawerTitle"
      aria-hidden={!isOpen}
    >
      <div className="drawer-header">
        <div>
          <span className="eyebrow">Direct Reservation</span>
          <h2 className="section-title" id="drawerTitle" style={{ fontSize: '2rem' }}>
            Book a Room
          </h2>
        </div>
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close reservation drawer"
          style={{ position: 'static' }}
        >
          &times;
        </button>
      </div>

      {!confirmation ? (
        <form className="drawer-form" onSubmit={handleSubmit}>
          <div className="form-row-2">
            <div className="form-group">
              <label htmlFor="drawerCheckIn">Check-In</label>
              <input
                type="date"
                id="drawerCheckIn"
                min={minToday}
                value={checkIn}
                onChange={(e) => handleCheckInChange(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="drawerCheckOut">Check-Out</label>
              <input
                type="date"
                id="drawerCheckOut"
                min={minCheckout}
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label htmlFor="drawerRoom">Room Type</label>
              <select
                id="drawerRoom"
                value={roomKey}
                onChange={(e) => {
                  setRoomKey(e.target.value as RoomKey);
                  setPreferredUnit('');
                }}
              >
                {ROOM_LIST.map((item) => (
                  <option key={item.key} value={item.key}>
                    {item.name} ({formatCurrency(item.price)}/nt)
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="drawerGuests">Guests</label>
              <select
                id="drawerGuests"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
              >
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
              </select>
            </div>
          </div>

          {tierUnits.length > 0 && (
            <div className="form-group">
              <label htmlFor="drawerUnit">
                Room Number ({availableTierUnits.length} of {tierUnits.length} Available)
              </label>
              <select
                id="drawerUnit"
                value={preferredUnit}
                onChange={(e) => setPreferredUnit(e.target.value)}
              >
                <option value="">Any Available {room.name}</option>
                {tierUnits.map((unit) => (
                  <option
                    key={unit.unitCode}
                    value={unit.unitCode}
                    disabled={unit.status === 'occupied'}
                  >
                    Room {unit.unitCode} ({unit.floorLabel}) — {unit.bedType}{' '}
                    {unit.status === 'occupied' ? '[Occupied]' : '[Available]'}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="form-group">
            <label htmlFor="drawerGuestName">Full Name</label>
            <input
              type="text"
              id="drawerGuestName"
              placeholder="e.g. Aarav Shrestha"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="drawerGuestEmail">Email Address</label>
            <input
              type="email"
              id="drawerGuestEmail"
              placeholder="aarav@example.com"
              value={guestEmail}
              onChange={(e) => setGuestEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="drawerFlight">
              Flight Number (Optional · For Skybridge / Shuttle Timing)
            </label>
            <input
              type="text"
              id="drawerFlight"
              placeholder="e.g. QR 650 · Arriving KTM 21:30"
              value={flightNumber}
              onChange={(e) => setFlightNumber(e.target.value)}
            />
          </div>

          <div className="summary-box" aria-live="polite">
            <div className="summary-line">
              <span>
                {room.name}
                {preferredUnit ? ` (Room ${preferredUnit})` : ''} &times; {nights}{' '}
                {nights === 1 ? 'night' : 'nights'}
              </span>
              <span>{formatCurrency(total)}</span>
            </div>
            <div className="summary-line">
              <span>Hot &amp; Cold Bath · Coffee &amp; Tea</span>
              <span>Included</span>
            </div>
            <div className="summary-total">
              <span>Estimated Total</span>
              <span>{formatCurrency(total)}</span>
            </div>
          </div>

          {errorMsg ? <p className="form-error">{errorMsg}</p> : null}

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', marginTop: '0.5rem' }}
            disabled={submitting}
          >
            {submitting ? 'Confirming Request...' : 'Confirm Booking Request'}
          </button>
        </form>
      ) : (
        <div className="confirmation-card">
          <span className="eyebrow">Ref · {confirmation.referenceCode}</span>
          <h3 className="display-serif" style={{ fontSize: '1.75rem', marginTop: '0.6rem' }}>
            Namaste — your booking is received.
          </h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)', marginTop: '0.75rem' }}>
            Dhanyabad, {confirmation.guestName}. A booking request for {confirmation.roomName}
            {confirmation.preferredUnit ? ` (Room ${confirmation.preferredUnit})` : ''} (
            {confirmation.checkIn} to {confirmation.checkOut}, {confirmation.nights}{' '}
            {confirmation.nights === 1 ? 'night' : 'nights'} &middot;{' '}
            {formatCurrency(confirmation.total)}) has been sent to our desk. We will confirm
            shortly via {confirmation.guestEmail}.
          </p>
          <button
            type="button"
            className="btn btn-outline"
            style={{ marginTop: '1.25rem' }}
            onClick={() => setConfirmation(null)}
          >
            Modify Reservation
          </button>
        </div>
      )}
    </aside>
  );
}
