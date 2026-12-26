import React from 'react';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import EnquiryForm from '../components/EnquiryForm';
import { getWhatsAppLink, siteConfig } from '../config/siteConfig';
import './ContactPage.css';
import './InnerPages.css';

export default function ContactPage() {
  return (
    <>
      <Seo
        title="Contact Us | Aaranya Spa – Jaipur, Rajasthan"
        description="Contact Aaranya Spa in Jaipur for spa bookings and enquiries. Call +91 9202821568, chat on WhatsApp, or email Suraj776563@gmail.com."
        path="/contact-us"
      />

      <PageHero
        eyebrow="Get in Touch"
        title="Contact Aaranya Spa"
        subtitle="Have a question about our spa services, timings, or booking availability in Jaipur? Reach out directly via phone, WhatsApp, or email."
        breadcrumbLabel="Contact Us"
      />

      <section className="section section-ivory" id="booking">
        <div className="container contact-layout">
          <Reveal className="contact-cards">
            <div className="contact-card">
              <div className="contact-card__icon" aria-hidden="true">
                <Phone size={20} strokeWidth={1.6} />
              </div>
              <div>
                <h2 className="contact-card__title">Phone</h2>
                <p className="contact-card__text">Speak with us directly for quick enquiries.</p>
                <a href={siteConfig.phoneHref} className="contact-card__link">
                  {siteConfig.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-card__icon contact-card__icon--wa" aria-hidden="true">
                <MessageCircle size={20} strokeWidth={1.6} />
              </div>
              <div>
                <h2 className="contact-card__title">WhatsApp</h2>
                <p className="contact-card__text">Message us anytime to check slots and details.</p>
                <a
                  href={getWhatsAppLink(
                    'Hello Aaranya Spa, I would like to enquire about your spa services in Jaipur.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-card__link"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-card__icon" aria-hidden="true">
                <Mail size={20} strokeWidth={1.6} />
              </div>
              <div>
                <h2 className="contact-card__title">Email</h2>
                <p className="contact-card__text">Write to us with your questions or preferred dates.</p>
                <a href={siteConfig.emailHref} className="contact-card__link">
                  {siteConfig.email}
                </a>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-card__icon" aria-hidden="true">
                <MapPin size={20} strokeWidth={1.6} />
              </div>
              <div>
                <h2 className="contact-card__title">Location</h2>
                <p className="contact-card__text">
                  {siteConfig.streetAddress
                    ? `${siteConfig.streetAddress}, ${siteConfig.locationSummary}`
                    : `${siteConfig.locationSummary}. Exact street address and directions are shared upon enquiry.`}
                </p>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-card__icon" aria-hidden="true">
                <Clock size={20} strokeWidth={1.6} />
              </div>
              <div>
                <h2 className="contact-card__title">Hours</h2>
                <p className="contact-card__text">{siteConfig.openingHoursDisplay}</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={90} className="contact-form-wrap">
            <span className="eyebrow">Booking Enquiry</span>
            <h2 className="contact-form-title">Send a Direct Message</h2>
            <p className="contact-form-subtitle">
              Fill in your details below and choose whether to send your enquiry straight through
              WhatsApp or your email app.
            </p>
            <EnquiryForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
