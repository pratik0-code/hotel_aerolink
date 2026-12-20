'use client';

import Image from 'next/image';
import { useState } from 'react';
import { FLOOR_DIRECTORY, ROOM_LIST, RoomFilter, RoomKey, formatCurrency } from '@/data/hotel';
import type { RoomUnit } from '@/lib/hotelStore';

interface RoomsSectionProps {
  roomUnits: RoomUnit[];
  onSelectRoomDetail: (roomKey: RoomKey) => void;
  onSelectBookRoom: (roomKey: RoomKey, preferredUnit?: string) => void;
}

const FILTERS: { key: RoomFilter; label: string }[] = [
  { key: 'all', label: 'All (12 Rooms)' },
  { key: 'basic', label: 'Ground Floor' },
  { key: 'standard', label: '1st & 2nd Floor' },
  { key: 'deluxe', label: '3rd & 4th Floor' },
];

export function RoomsSection({
  roomUnits,
  onSelectRoomDetail,
  onSelectBookRoom,
}: RoomsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<RoomFilter>('all');

  const visibleRooms = ROOM_LIST.filter(
    (room) => activeFilter === 'all' || room.categories.includes(activeFilter)
  );

  const totalAvailable = roomUnits.filter((u) => u.status === 'available').length;

  return (
    <section className="rooms-section" id="rooms">
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="eyebrow">Accommodations</span>
            <h2 className="section-title">Private Sanctuaries</h2>
          </div>

          <div className="filter-tabs" role="tablist" aria-label="Filter rooms by category">
            {FILTERS.map((filter) => {
              const active = activeFilter === filter.key;
              return (
                <button
                  key={filter.key}
                  type="button"
                  className={`filter-tab${active ? ' is-active' : ''}`}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter.key)}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="rooms-grid">
          {visibleRooms.map((room) => {
            const tierUnits = roomUnits.filter((u) => u.roomKey === room.key);
            const availableUnits = tierUnits.filter((u) => u.status === 'available');
            const hasLiveCounts = tierUnits.length > 0;
            const isSoldOut = hasLiveCounts && availableUnits.length === 0;

            return (
              <article key={room.key} className="room-card">
                <div className="room-image-wrap">
                  <span className="room-tag">{room.tag}</span>
                  {hasLiveCounts && (
                    <span
                      className={`room-availability-badge ${
                        isSoldOut ? 'is-occupied' : 'is-available'
                      }`}
                    >
                      {isSoldOut
                        ? 'Occupied'
                        : `${availableUnits.length} of ${tierUnits.length} Available`}
                    </span>
                  )}
                  <Image
                    src={room.image}
                    alt={room.alt}
                    fill
                    sizes="(max-width: 860px) 100vw, (max-width: 1080px) 50vw, 33vw"
                  />
                </div>
                <div className="room-body">
                  <div className="room-meta">
                    <span>{room.shortMeta}</span>
                    <span>{room.occupancyLabel}</span>
                  </div>
                  <h3 className="room-title">{room.name}</h3>
                  <p className="room-desc">{room.cardDescription}</p>
                  <div className="room-footer">
                    <div className="room-price">
                      <strong>{formatCurrency(room.price)}</strong> / night
                    </div>
                    <div className="room-actions">
                      <button
                        type="button"
                        className="text-link-btn"
                        onClick={() => onSelectRoomDetail(room.key)}
                      >
                        Details
                      </button>
                      <button
                        type="button"
                        className="btn btn-outline"
                        style={{ padding: '0.55rem 1rem' }}
                        disabled={isSoldOut}
                        onClick={() => onSelectBookRoom(room.key)}
                      >
                        {isSoldOut ? 'Full' : 'Book Now'}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="floor-directory" aria-label="Floor by floor room directory">
          <div className="floor-directory-header">
            <span className="eyebrow">
              5 Floors · 12 Rooms Total
              {roomUnits.length > 0 ? ` · ${totalAvailable} Available Now` : ''}
            </span>
            <p className="floor-directory-note">
              Click any available room number to book it directly
            </p>
          </div>
          <div className="floor-directory-grid">
            {FLOOR_DIRECTORY.map((floor) => {
              const floorUnits = roomUnits.filter((u) => u.floorLabel === floor.floorLabel);
              return (
                <div key={floor.id} className="floor-pill">
                  <div className="floor-pill-top">
                    <span className="floor-pill-name">{floor.floorLabel}</span>
                    <span className="floor-pill-price">{formatCurrency(floor.price)} / nt</span>
                  </div>
                  <span className="floor-pill-meta">
                    {floor.roomCount} Rooms · {floor.tierLabel}
                  </span>
                  {floorUnits.length > 0 ? (
                    <div className="floor-unit-chips">
                      {floorUnits.map((unit) => {
                        const available = unit.status === 'available';
                        return (
                          <button
                            key={unit.unitCode}
                            type="button"
                            disabled={!available}
                            title={`${unit.unitCode}: ${unit.bedType} (${unit.hasAC ? 'A/C' : 'Non A/C'}) — ${available ? 'Available' : 'Occupied'}`}
                            className={`unit-chip ${available ? 'is-available' : 'is-occupied'}`}
                            onClick={() => onSelectBookRoom(floor.roomKey, unit.unitCode)}
                          >
                            <span className="unit-chip-dot" />
                            <span>{unit.unitCode}</span>
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <span className="floor-pill-units">{floor.roomsSummary}</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
