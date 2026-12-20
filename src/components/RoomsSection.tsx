'use client';

import Image from 'next/image';
import { useState } from 'react';
import { FLOOR_DIRECTORY, ROOM_LIST, RoomFilter, RoomKey, formatCurrency } from '@/data/hotel';

interface RoomsSectionProps {
  onSelectRoomDetail: (roomKey: RoomKey) => void;
  onSelectBookRoom: (roomKey: RoomKey) => void;
}

const FILTERS: { key: RoomFilter; label: string }[] = [
  { key: 'all', label: 'All (12 Rooms)' },
  { key: 'basic', label: 'Ground Floor' },
  { key: 'standard', label: '1st & 2nd Floor' },
  { key: 'deluxe', label: '3rd & 4th Floor' },
];

export function RoomsSection({ onSelectRoomDetail, onSelectBookRoom }: RoomsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<RoomFilter>('all');

  const visibleRooms = ROOM_LIST.filter(
    (room) => activeFilter === 'all' || room.categories.includes(activeFilter)
  );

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
          {visibleRooms.map((room) => (
            <article key={room.key} className="room-card">
              <div className="room-image-wrap">
                <span className="room-tag">{room.tag}</span>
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
                      onClick={() => onSelectBookRoom(room.key)}
                    >
                      Select
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="floor-directory" aria-label="Floor by floor room directory">
          <div className="floor-directory-header">
            <span className="eyebrow">5 Floors · 12 Rooms Total</span>
            <p className="floor-directory-note">
              Ground Floor to 4th Floor — transparent nightly rates in NPR
            </p>
          </div>
          <div className="floor-directory-grid">
            {FLOOR_DIRECTORY.map((floor) => (
              <button
                key={floor.id}
                type="button"
                className="floor-pill"
                onClick={() => onSelectBookRoom(floor.roomKey)}
              >
                <span className="floor-pill-name">{floor.floorLabel}</span>
                <span className="floor-pill-meta">
                  {floor.roomCount} Rooms · {floor.tierLabel}
                </span>
                <span className="floor-pill-units">{floor.roomsSummary}</span>
                <span className="floor-pill-price">{formatCurrency(floor.price)} / night</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
