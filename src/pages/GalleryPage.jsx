import React, { useState } from 'react';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import GallerySection from '../components/GallerySection';
import CtaBand from '../components/CtaBand';
import { brandImages, galleryCategories, galleryItems } from '../data/services';
import './GalleryPage.css';
import './InnerPages.css';

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredItems =
    activeCategory === 'all'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <>
      <Seo
        title="Gallery | Aaranya Spa – Vaishali Nagar, Jaipur Interiors & Rooms"
        description="View photographs of Aaranya Spa in Vaishali Nagar, Jaipur—including our massage rooms, spa interiors, reception area, relaxation lounge, and couple spa setup."
        path="/gallery"
      />

      <PageHero
        eyebrow="Atmosphere & Spaces"
        title="Inside Aaranya Spa"
        subtitle="Explore the calm interiors, warm reception area, massage rooms, relaxation lounge, and couple spa setup designed for peaceful moments in Vaishali Nagar, Jaipur."
        breadcrumbLabel="Gallery"
        image={brandImages.reception}
        imageAlt="Serene Aaranya Spa reception area with scalloped plaster arch and carved teak desk in Vaishali Nagar, Jaipur"
      />

      <section className="section section-ivory">
        <div className="container">
          <div className="gallery-filter" role="tablist" aria-label="Filter gallery images">
            {galleryCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                className={`gallery-filter__btn ${activeCategory === cat.id ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <Reveal key={activeCategory}>
            <GallerySection items={filteredItems} />
          </Reveal>

          <Reveal className="gallery-note-wrap">
            <div className="info-note">
              <strong>Visit Us in Person:</strong> Tap any image above to inspect it in full size.
              To arrange a visit to Aaranya Spa in Vaishali Nagar, Jaipur, reach out on WhatsApp or
              call us directly.
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Plan Your Visit"
        title="Experience our serene space in Vaishali Nagar"
        description="Enquire directly on WhatsApp, phone, or email for appointment availability and directions to Aaranya Spa."
      />
    </>
  );
}
