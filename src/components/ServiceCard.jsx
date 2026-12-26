import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { getWhatsAppLink } from '../config/siteConfig';
import './ServiceCard.css';

export default function ServiceCard({ service }) {
  const enquiryMsg = `Hello Aaranya Spa, I would like to enquire about ${service.title} and appointment availability at your Vaishali Nagar, Jaipur spa.`;

  return (
    <article className="service-card">
      <div className="service-card__media">
        <img
          src={service.image}
          alt={service.imageAlt}
          loading="lazy"
          decoding="async"
          width="640"
          height="480"
        />
      </div>

      <div className="service-card__body">
        <span className="service-card__category">{service.categoryLabel}</span>
        <h3 className="service-card__title">{service.title}</h3>
        <p className="service-card__desc">{service.shortDescription}</p>

        <div className="service-card__actions">
          <a
            href={getWhatsAppLink(enquiryMsg)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm"
          >
            <MessageCircle size={15} strokeWidth={1.8} aria-hidden="true" />
            <span>Enquire Now</span>
          </a>
          <Link to={service.route} className="text-link">
            <span>Explore</span>
            <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
