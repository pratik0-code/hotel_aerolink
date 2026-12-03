'use client';

import Image from 'next/image';
import { useState } from 'react';
import { ROOM_LIST, RoomFilter, RoomKey, formatCurrency } from '@/data/hotel';

interface RoomsSectionProps {
  onSelectRoomDetail: (roomKey: RoomKey) => void;
  onSelectBookRoom: (roomKey: RoomKey) => void;
}

const FILTERS: { key: RoomFilter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'room', label: 'Rooms' },
  { key: 'suite', label: 'Suites' },
  { key: 'transit', label: 'Day-Transit' },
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
                    From <strong>{formatCurrency(room.price)}</strong> / night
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
      </div>
    </section>
  );
}
