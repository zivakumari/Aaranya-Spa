import React, { useState } from 'react';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import ServiceCard from '../components/ServiceCard';
import CtaBand from '../components/CtaBand';
import { brandImages, serviceCategories, services } from '../data/services';
import './ServicesPage.css';
import './InnerPages.css';

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredServices =
    activeCategory === 'all'
      ? services
      : services.filter((item) => item.category === activeCategory);

  return (
    <>
      <Seo
        title="Our Services | Aaranya Spa – Best Spa in Vaishali Nagar, Jaipur"
        description="Explore spa services at Aaranya Spa in Vaishali Nagar, Jaipur: Swedish massage, deep tissue massage, aromatherapy, couple spa, relaxation massage, and body spa treatments."
        path="/services"
      />

      <PageHero
        eyebrow="Spa Menu"
        title="Our Services"
        subtitle="Six calm, thoughtfully structured spa experiences designed for rest, ease, and quiet renewal in Vaishali Nagar, Jaipur."
        breadcrumbLabel="Our Services"
        image={brandImages.swedish}
        imageAlt="Folded warm ivory linen towels and botanical massage oil arranged at Aaranya Spa in Vaishali Nagar, Jaipur"
      />

      <section className="section section-ivory">
        <div className="container">
          <div className="services-filter" role="tablist" aria-label="Filter spa services">
            {serviceCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                className={`services-filter__btn ${
                  activeCategory === cat.id ? 'is-active' : ''
                }`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="grid-3">
            {filteredServices.map((service, idx) => (
              <Reveal key={service.id} delay={(idx % 3) * 60}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>

          <Reveal className="services-note-wrap">
            <div className="info-note">
              <strong>Pricing &amp; Availability:</strong> Current session durations, availability,
              and pricing are shared directly upon enquiry so you receive accurate details before
              confirming your appointment.
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Personal Guidance"
        title="Not sure which treatment feels right for you?"
        description="Message or call us and share how you are feeling—we will happily guide you through our options."
        whatsappMessage="Hello Aaranya Spa, I would like guidance on choosing a spa service in Jaipur."
      />
    </>
  );
}
