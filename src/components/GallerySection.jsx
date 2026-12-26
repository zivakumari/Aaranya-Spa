import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import './GallerySection.css';

export default function GallerySection({ items }) {
  const [activeIndex, setActiveIndex] = useState(null);

  const isOpen = activeIndex !== null;

  useEffect(() => {
    document.body.classList.toggle('modal-open', isOpen);
    return () => document.body.classList.remove('modal-open');
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') setActiveIndex((i) => (i + 1) % items.length);
      if (e.key === 'ArrowLeft') setActiveIndex((i) => (i - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, items.length]);

  const activeItem = isOpen ? items[activeIndex] : null;

  return (
    <>
      <div className="gallery-grid">
        {items.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            className={`gallery-tile ${idx === 0 ? 'gallery-tile--featured' : ''}`}
            onClick={() => setActiveIndex(idx)}
            aria-label={`View larger photo: ${item.caption}`}
          >
            <img
              src={item.src}
              alt={item.alt}
              loading="lazy"
              decoding="async"
              width="720"
              height="540"
            />
            <span className="gallery-tile__caption">{item.caption}</span>
          </button>
        ))}
      </div>

      {isOpen && activeItem && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.caption}
          onClick={() => setActiveIndex(null)}
        >
          <button
            type="button"
            className="lightbox__close"
            aria-label="Close gallery view"
            onClick={() => setActiveIndex(null)}
          >
            <X size={26} strokeWidth={1.6} />
          </button>

          <button
            type="button"
            className="lightbox__nav lightbox__nav--prev"
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((i) => (i - 1 + items.length) % items.length);
            }}
          >
            <ChevronLeft size={28} strokeWidth={1.6} />
          </button>

          <figure className="lightbox__figure" onClick={(e) => e.stopPropagation()}>
            <img src={activeItem.src} alt={activeItem.alt} />
            <figcaption>{activeItem.caption}</figcaption>
          </figure>

          <button
            type="button"
            className="lightbox__nav lightbox__nav--next"
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((i) => (i + 1) % items.length);
            }}
          >
            <ChevronRight size={28} strokeWidth={1.6} />
          </button>
        </div>
      )}
    </>
  );
}
