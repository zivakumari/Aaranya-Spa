import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Phone } from 'lucide-react';
import { getWhatsAppLink, siteConfig } from '../config/siteConfig';
import Reveal from './Reveal';
import './CtaBand.css';

export default function CtaBand({
  eyebrow = 'Begin Your Pause',
  title = 'Ready for a quiet moment away from the rush?',
  description = 'Reach out directly to check available timings, discuss the treatment best suited for you, or arrange your visit to Aaranya Spa in Jaipur.',
  whatsappMessage = 'Hello Aaranya Spa, I would like to enquire about booking a session in Jaipur.',
}) {
  return (
    <section className="section section-forest cta-band">
      <div className="container">
        <Reveal className="cta-band__inner">
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="section-title cta-band__title">{title}</h2>
          <p className="section-subtitle cta-band__desc">{description}</p>
          <div className="cta-band__actions">
            <a
              href={getWhatsAppLink(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-light"
            >
              <MessageCircle size={17} strokeWidth={1.85} aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
            <a href={siteConfig.phoneHref} className="btn btn-outline-light">
              <Phone size={16} strokeWidth={1.8} aria-hidden="true" />
              <span>Call {siteConfig.phoneDisplay}</span>
            </a>
            <Link to="/contact-us#booking" className="btn btn-outline-light">
              <span>Enquiry Form</span>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
