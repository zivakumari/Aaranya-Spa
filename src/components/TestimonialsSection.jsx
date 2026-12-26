import React from 'react';
import { MessageCircle, Mail, Leaf } from 'lucide-react';
import { testimonials } from '../data/testimonials';
import { getWhatsAppLink, getMailtoLink } from '../config/siteConfig';
import Reveal from './Reveal';
import './TestimonialsSection.css';

/**
 * Displays verified guest testimonials when added in src/data/testimonials.js.
 * Until genuine guest feedback is collected, renders an honest, refined
 * early-guest invitation—never fabricated reviews or ratings.
 */
export default function TestimonialsSection() {
  const hasVerifiedTestimonials = testimonials.length > 0;

  return (
    <section className="section section-beige">
      <div className="container">
        <Reveal className="section-header centered">
          <span className="eyebrow">Guest Reflections</span>
          <h2 className="section-title">Words from Our Guests</h2>
          <p className="section-subtitle">
            {hasVerifiedTestimonials
              ? 'Reflections shared by guests who have visited Aaranya Spa in Vaishali Nagar, Jaipur.'
              : 'Aaranya Spa is a newly introduced wellness space in Vaishali Nagar, Jaipur. We publish only genuine guest feedback—never fabricated reviews or ratings.'}
          </p>
        </Reveal>

        {hasVerifiedTestimonials ? (
          <div className="grid-3">
            {testimonials.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 70} className="testimonial-card">
                <blockquote className="testimonial-card__quote">&ldquo;{item.quote}&rdquo;</blockquote>
                <div className="testimonial-card__meta">
                  <span className="testimonial-card__name">{item.name}</span>
                  {item.context && <span className="testimonial-card__context">{item.context}</span>}
                </div>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal className="testimonials-empty">
            <div className="testimonials-empty__icon" aria-hidden="true">
              <Leaf size={26} strokeWidth={1.35} />
            </div>
            <h3 className="testimonials-empty__title">Welcome to Our Opening Chapter in Jaipur</h3>
            <p className="testimonials-empty__text">
              As we welcome guests to Aaranya Spa in Vaishali Nagar, genuine reviews shared after
              each visit will be featured right here. Have you recently visited or enquired with us?
              We would truly value hearing your thoughts.
            </p>
            <div className="testimonials-empty__actions">
              <a
                href={getWhatsAppLink(
                  'Hello Aaranya Spa, I would like to share feedback about my experience.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
              >
                <MessageCircle size={15} strokeWidth={1.8} aria-hidden="true" />
                <span>Share Feedback on WhatsApp</span>
              </a>
              <a
                href={getMailtoLink('Guest Feedback – Aaranya Spa Jaipur')}
                className="btn btn-outline btn-sm"
              >
                <Mail size={15} strokeWidth={1.75} aria-hidden="true" />
                <span>Send via Email</span>
              </a>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
