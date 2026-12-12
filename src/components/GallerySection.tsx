'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { GalleryCategory, GalleryPhoto, HOTEL_GALLERY } from '@/data/hotel';

const GALLERY_FILTERS: { key: GalleryCategory; label: string }[] = [
  { key: 'all', label: 'All Photos' },
  { key: 'spaces', label: 'Spaces & Dining' },
  { key: 'rooms', label: 'Rooms & Baths' },
];

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);

  const visiblePhotos = HOTEL_GALLERY.filter(
    (photo) => activeCategory === 'all' || photo.category === activeCategory
  );

  useEffect(() => {
    if (!selectedPhoto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedPhoto(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedPhoto]);

  return (
    <section className="gallery-section" id="gallery">
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="eyebrow">Inside Hotel Aerolink</span>
            <h2 className="section-title">Property Gallery</h2>
          </div>

          <div className="filter-tabs" role="tablist" aria-label="Filter hotel gallery photos">
            {GALLERY_FILTERS.map((filter) => {
              const active = activeCategory === filter.key;
              return (
                <button
                  key={filter.key}
                  type="button"
                  className={`filter-tab${active ? ' is-active' : ''}`}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(filter.key)}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="gallery-grid">
          {visiblePhotos.map((photo) => (
            <button
              key={photo.id}
              type="button"
              className="gallery-card"
              onClick={() => setSelectedPhoto(photo)}
              aria-label={`View ${photo.title}`}
            >
              <div className="gallery-image-wrap">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 25vw"
                />
              </div>
              <div className="gallery-caption">
                <span className="gallery-title">{photo.title}</span>
                <span className="gallery-sub">{photo.caption}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selectedPhoto && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.title}
          onClick={() => setSelectedPhoto(null)}
        >
          <div className="gallery-lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close-btn gallery-lightbox-close"
              onClick={() => setSelectedPhoto(null)}
              aria-label="Close photo preview"
            >
              &times;
            </button>
            <div className="gallery-lightbox-media">
              <Image
                src={selectedPhoto.src}
                alt={selectedPhoto.alt}
                fill
                sizes="(max-width: 960px) 95vw, 900px"
              />
            </div>
            <div className="gallery-lightbox-meta">
              <h3>{selectedPhoto.title}</h3>
              <p>{selectedPhoto.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
