'use client';

import Image from 'next/image';
import { ROOMS, RoomKey, formatCurrency } from '@/data/hotel';

interface RoomModalProps {
  roomKey: RoomKey | null;
  onClose: () => void;
  onReserve: (roomKey: RoomKey) => void;
}

export function RoomModal({ roomKey, onClose, onReserve }: RoomModalProps) {
  const room = roomKey ? ROOMS[roomKey] : ROOMS.sanctuary;
  const isOpen = roomKey !== null;

  return (
    <div
      className={`room-modal${isOpen ? ' is-open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalRoomTitle"
      aria-hidden={!isOpen}
    >
      <div className="room-modal-media">
        <Image src={room.image} alt={room.alt} fill sizes="(max-width: 860px) 100vw, 460px" />
      </div>
      <div className="room-modal-body">
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close room details"
        >
          &times;
        </button>
        <span className="eyebrow">{room.meta}</span>
        <h2 className="section-title" id="modalRoomTitle" style={{ fontSize: '2.3rem' }}>
          {room.name}
        </h2>
        <p className="lead-copy" style={{ marginTop: '0.9rem', fontSize: '0.96rem' }}>
          {room.description}
        </p>

        <ul className="amenity-list">
          {room.amenities.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="room-footer" style={{ marginTop: 'auto' }}>
          <div className="room-price">
            From <strong>{formatCurrency(room.price)}</strong> / night
          </div>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onReserve(room.key)}
          >
            Reserve Sanctuary
          </button>
        </div>
      </div>
    </div>
  );
}
