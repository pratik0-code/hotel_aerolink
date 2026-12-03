'use client';

import { useState } from 'react';
import { TESTIMONIALS } from '@/data/hotel';

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const current = TESTIMONIALS[index];

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section className="testimonials-section">
      <div className="container testimonial-shell">
        <span className="eyebrow">Guest Reflections</span>
        <blockquote className="testimonial-quote">{current.quote}</blockquote>
        <div className="testimonial-author">{current.author}</div>

        <div className="testimonial-controls">
          <button
            type="button"
            className="circle-nav-btn"
            onClick={handlePrev}
            aria-label="Previous quote"
          >
            &larr;
          </button>
          <span className="testimonial-counter">
            0{index + 1} / 0{TESTIMONIALS.length}
          </span>
          <button
            type="button"
            className="circle-nav-btn"
            onClick={handleNext}
            aria-label="Next quote"
          >
            &rarr;
          </button>
        </div>
      </div>
    </section>
  );
}
