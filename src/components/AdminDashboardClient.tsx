'use client';

import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import { formatCurrency } from '@/data/hotel';
import { AdminLoginForm } from './AdminLoginForm';
import type {
  PaymentStatus,
  ReservationRecord,
  ReservationStatus,
  RoomOccupancyStatus,
  RoomUnit,
} from '@/lib/hotelStore';

const FLOOR_ORDER = ['4th Floor', '3rd Floor', '2nd Floor', '1st Floor', 'Ground Floor'];

const STATUS_LABELS: Record<ReservationStatus, string> = {
  pending: 'Pending',
  confirmed: 'Confirmed',
  checked_in: 'Checked In',
  cancelled: 'Cancelled',
};

const PAYMENT_STATUS_LABELS: Record<PaymentStatus, string> = {
  unpaid: 'Pay at Hotel',
  pending_gateway: 'Pending Gateway',
  paid: 'Paid',
  failed: 'Failed',
};

export function AdminDashboardClient() {
  const [rooms, setRooms] = useState<RoomUnit[]>([]);
  const [reservations, setReservations] = useState<ReservationRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyUnit, setBusyUnit] = useState<string | null>(null);
  const [busyRef, setBusyRef] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [needsLogin, setNeedsLogin] = useState(false);

  const loadAll = useCallback(async () => {
    setErrorMsg('');
    try {
      const [roomsRes, reservationsRes] = await Promise.all([
        fetch('/api/rooms', { cache: 'no-store' }),
        fetch('/api/reservations', { cache: 'no-store' }),
      ]);

      if (reservationsRes.status === 401) {
        setNeedsLogin(true);
        return;
      }

      const roomsData = await roomsRes.json();
      const reservationsData = await reservationsRes.json();

      if (!roomsRes.ok) {
        setErrorMsg(roomsData.error || 'Failed to load rooms.');
      } else if (!reservationsRes.ok) {
        setErrorMsg(reservationsData.error || 'Failed to load reservations.');
      } else if (roomsData.storage?.isVercelWithoutRedis) {
        setErrorMsg(
          'Vercel persistent storage is not connected yet. Add Upstash Redis in Vercel Storage (UPSTASH_REDIS_REST_URL & UPSTASH_REDIS_REST_TOKEN) and redeploy so changes persist.'
        );
      }

      if (Array.isArray(roomsData.rooms)) {
        setRooms(roomsData.rooms);
      }
      if (Array.isArray(reservationsData.reservations)) {
        setReservations(reservationsData.reservations);
      }
    } catch {
      setErrorMsg('Failed to load live hotel data.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const handleToggleRoom = async (unit: RoomUnit) => {
    const nextStatus: RoomOccupancyStatus = unit.status === 'available' ? 'occupied' : 'available';
    setBusyUnit(unit.unitCode);
    setErrorMsg('');

    try {
      const res = await fetch(`/api/rooms/${encodeURIComponent(unit.unitCode)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not update room status.');
        return;
      }

      setRooms((prev) =>
        prev.map((item) => (item.unitCode === unit.unitCode ? data.room : item))
      );
    } catch {
      setErrorMsg('Network error updating room status.');
    } finally {
      setBusyUnit(null);
    }
  };

  const handleReservationUpdate = async (
    referenceCode: string,
    updates: { status?: ReservationStatus; paymentStatus?: PaymentStatus }
  ) => {
    setBusyRef(referenceCode);
    setErrorMsg('');

    try {
      const res = await fetch(`/api/reservations/${encodeURIComponent(referenceCode)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not update booking.');
        return;
      }

      setReservations((prev) =>
        prev.map((item) => (item.referenceCode === referenceCode ? data.reservation : item))
      );
    } catch {
      setErrorMsg('Network error updating booking.');
    } finally {
      setBusyRef(null);
    }
  };

  const handleSignOut = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    window.location.href = '/admin';
  };

  const availableCount = rooms.filter((r) => r.status === 'available').length;
  const occupiedCount = rooms.filter((r) => r.status === 'occupied').length;
  const pendingCount = reservations.filter((r) => r.status === 'pending').length;

  if (needsLogin) {
    return <AdminLoginForm />;
  }

  return (
    <div className="admin-shell">
      <header className="admin-topbar">
        <div className="container admin-topbar-inner">
          <div>
            <span className="eyebrow">Hotel Aerolink · Management</span>
            <h1 className="admin-title">Admin Dashboard</h1>
          </div>
          <div className="admin-topbar-actions">
            <button type="button" className="btn btn-outline" onClick={loadAll}>
              Refresh
            </button>
            <Link href="/" className="btn btn-outline">
              Hotel Site
            </Link>
            <button type="button" className="btn btn-primary" onClick={handleSignOut}>
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="container admin-main">
        {errorMsg && (
          <div className="admin-alert" role="alert">
            {errorMsg}
          </div>
        )}

        <section className="admin-kpis" aria-label="Hotel occupancy summary">
          <div className="admin-kpi-card">
            <span className="admin-kpi-label">Total Rooms</span>
            <strong className="admin-kpi-value">{rooms.length || 12}</strong>
          </div>
          <div className="admin-kpi-card">
            <span className="admin-kpi-label">Available Now</span>
            <strong className="admin-kpi-value is-available">{availableCount}</strong>
          </div>
          <div className="admin-kpi-card">
            <span className="admin-kpi-label">Occupied</span>
            <strong className="admin-kpi-value is-occupied">{occupiedCount}</strong>
          </div>
          <div className="admin-kpi-card">
            <span className="admin-kpi-label">Pending Bookings</span>
            <strong className="admin-kpi-value">{pendingCount}</strong>
          </div>
        </section>

        <section className="admin-section">
          <div className="admin-section-header">
            <div>
              <span className="eyebrow">Room Occupancy Control</span>
              <h2 className="admin-section-title">5-Floor Room Status</h2>
            </div>
            <p className="admin-section-note">
              Click a room status button to mark it Available or Occupied. Changes update the guest
              booking view immediately.
            </p>
          </div>

          {loading ? (
            <p className="admin-empty">Loading rooms…</p>
          ) : (
            <div className="admin-floors">
              {FLOOR_ORDER.map((floorLabel) => {
                const floorRooms = rooms.filter((r) => r.floorLabel === floorLabel);
                if (floorRooms.length === 0) return null;

                return (
                  <div key={floorLabel} className="admin-floor-group">
                    <div className="admin-floor-heading">
                      <h3>{floorLabel}</h3>
                      <span>
                        {floorRooms.filter((r) => r.status === 'available').length} of{' '}
                        {floorRooms.length} available · {formatCurrency(floorRooms[0].price)} / night
                      </span>
                    </div>

                    <div className="admin-rooms-grid">
                      {floorRooms.map((unit) => {
                        const isAvailable = unit.status === 'available';
                        const isBusy = busyUnit === unit.unitCode;
                        return (
                          <div
                            key={unit.unitCode}
                            className={`admin-room-card${isAvailable ? '' : ' is-occupied'}`}
                          >
                            <div className="admin-room-head">
                              <strong className="admin-unit-code">Room {unit.unitCode}</strong>
                              <span
                                className={`status-badge ${
                                  isAvailable ? 'is-available' : 'is-occupied'
                                }`}
                              >
                                {isAvailable ? 'Available' : 'Occupied'}
                              </span>
                            </div>
                            <p className="admin-unit-meta">
                              {unit.bedType} · {unit.hasAC ? 'A/C' : 'Non A/C'}
                            </p>
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => handleToggleRoom(unit)}
                              className={`admin-toggle-btn ${
                                isAvailable ? 'make-occupied' : 'make-available'
                              }`}
                            >
                              {isBusy
                                ? 'Updating…'
                                : isAvailable
                                  ? 'Mark Occupied'
                                  : 'Mark Available'}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <section className="admin-section">
          <div className="admin-section-header">
            <div>
              <span className="eyebrow">Guest Requests</span>
              <h2 className="admin-section-title">Room Bookings ({reservations.length})</h2>
            </div>
          </div>

          {loading ? (
            <p className="admin-empty">Loading bookings…</p>
          ) : reservations.length === 0 ? (
            <div className="admin-empty-box">
              No room bookings yet. Bookings submitted from the hotel page will appear here.
            </div>
          ) : (
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Ref</th>
                    <th>Guest</th>
                    <th>Room</th>
                    <th>Stay</th>
                    <th>Total</th>
                    <th>Payment</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {reservations.map((res) => (
                    <tr key={res.referenceCode}>
                      <td>
                        <strong>{res.referenceCode}</strong>
                      </td>
                      <td>
                        <div>{res.guestName}</div>
                        <div className="admin-subtext">{res.guestEmail}</div>
                        {res.flightNumber && (
                          <div className="admin-subtext">Flight: {res.flightNumber}</div>
                        )}
                      </td>
                      <td>
                        <div>{res.roomName}</div>
                        <div className="admin-subtext">
                          {res.preferredUnit ? `Unit ${res.preferredUnit}` : 'Any available unit'} ·{' '}
                          {res.guests} Guest{res.guests > 1 ? 's' : ''}
                        </div>
                      </td>
                      <td>
                        <div>
                          {res.checkIn} → {res.checkOut}
                        </div>
                        <div className="admin-subtext">
                          {res.nights} night{res.nights > 1 ? 's' : ''}
                        </div>
                      </td>
                      <td>
                        <strong>{formatCurrency(res.total)}</strong>
                      </td>
                      <td>
                        <select
                          aria-label={`Payment status for ${res.referenceCode}`}
                          value={res.paymentStatus ?? 'unpaid'}
                          disabled={busyRef === res.referenceCode}
                          onChange={(e) =>
                            handleReservationUpdate(res.referenceCode, {
                              paymentStatus: e.target.value as PaymentStatus,
                            })
                          }
                          className="admin-status-select"
                        >
                          {(Object.keys(PAYMENT_STATUS_LABELS) as PaymentStatus[]).map((key) => (
                            <option key={key} value={key}>
                              {PAYMENT_STATUS_LABELS[key]}
                            </option>
                          ))}
                        </select>
                        {res.paymentReference && (
                          <div className="admin-subtext">{res.paymentReference}</div>
                        )}
                      </td>
                      <td>
                        <select
                          aria-label={`Status for ${res.referenceCode}`}
                          value={res.status}
                          disabled={busyRef === res.referenceCode}
                          onChange={(e) =>
                            handleReservationUpdate(res.referenceCode, {
                              status: e.target.value as ReservationStatus,
                            })
                          }
                          className="admin-status-select"
                        >
                          {(Object.keys(STATUS_LABELS) as ReservationStatus[]).map((key) => (
                            <option key={key} value={key}>
                              {STATUS_LABELS[key]}
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
