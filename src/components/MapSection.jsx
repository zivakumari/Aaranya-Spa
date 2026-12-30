import React from 'react';
import { ExternalLink, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { getWhatsAppLink, siteConfig } from '../config/siteConfig';
import Reveal from './Reveal';
import './MapSection.css';

export default function MapSection({
  eyebrow = 'Find Us',
  title = 'Visit Aaranya Spa in Vaishali Nagar, Jaipur',
  description = 'Conveniently located at A/33 on Gandhi Path Rd in Nemi Nagar, Vaishali Nagar, Jaipur.',
  surface = 'ivory',
}) {
  return (
    <section className={`section section-${surface} map-section`} id="location">
      <div className="container">
        <div className="map-layout">
          <Reveal className="map-info">
            <span className="eyebrow">{eyebrow}</span>
            <h2 className="section-title map-info__title">{title}</h2>
            <p className="section-subtitle map-info__desc">{description}</p>

            <div className="map-address-card">
              <div className="map-address-card__icon" aria-hidden="true">
                <MapPin size={20} strokeWidth={1.6} />
              </div>
              <div>
                <h3 className="map-address-card__label">Address</h3>
                <address className="map-address-card__text">{siteConfig.fullAddress}</address>
                <p className="map-address-card__landmark">
                  Click &ldquo;Get Directions&rdquo; below to open turn-by-turn navigation.
                </p>
              </div>
            </div>

            <div className="map-actions">
              <a
                href={siteConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <Navigation size={16} strokeWidth={1.8} aria-hidden="true" />
                <span>Get Directions</span>
                <ExternalLink size={14} strokeWidth={1.7} aria-hidden="true" />
              </a>
              <a href={siteConfig.phoneHref} className="btn btn-outline">
                <Phone size={16} strokeWidth={1.75} aria-hidden="true" />
                <span>{siteConfig.phoneDisplay}</span>
              </a>
            </div>

            <p className="map-helper">
              Need landmarks while on the way?{' '}
              <a
                href={getWhatsAppLink(siteConfig.defaultWhatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={14} strokeWidth={1.8} aria-hidden="true" />
                <span>Message us on WhatsApp</span>
              </a>
            </p>
            <p className="map-address-card__landmark" style={{ marginTop: '0.85rem' }}>
              Conveniently accessible from Nemi Nagar, Chitrakoot, Nirman Nagar, Queen’s Road, Sirsi
              Road, Ajmer Road, Mansarovar &amp; Bani Park (approx. 10 KM around Vaishali Nagar).
            </p>
          </Reveal>

          <Reveal delay={90} className="map-frame-wrap">
            <div className="map-frame">
              <iframe
                title="Google Maps location for Aaranya Spa, Vaishali Nagar, Jaipur"
                src={siteConfig.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
