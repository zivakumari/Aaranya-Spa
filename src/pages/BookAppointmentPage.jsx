import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import EnquiryForm from '../components/EnquiryForm';
import FaqSection from '../components/FaqSection';
import { bookingFaqs } from '../data/faqs';
import { getWhatsAppLink, siteConfig } from '../config/siteConfig';
import './ContactPage.css';
import './InnerPages.css';

export default function BookAppointmentPage() {
  return (
    <>
      <Seo
        title="Book Appointment | Aaranya Spa, Vaishali Nagar Jaipur"
        description="Book a spa or massage enquiry at Aaranya Spa in Nemi Nagar, Vaishali Nagar, Jaipur. Reach out directly via WhatsApp, phone, or our simple booking form."
        path="/book-appointment"
        faqs={bookingFaqs}
      />

      <PageHero
        eyebrow="Direct Booking Enquiry"
        title="Book Your Appointment"
        subtitle="Send an enquiry for Swedish massage, deep tissue massage, relaxation massage, aromatherapy, couple spa, or body spa care in Vaishali Nagar, Jaipur."
        breadcrumbLabel="Book Appointment"
      />

      <section className="section section-ivory">
        <div className="container contact-layout">
          <Reveal className="contact-cards">
            <div className="contact-card">
              <div className="contact-card__icon contact-card__icon--wa" aria-hidden="true">
                <MessageCircle size={20} strokeWidth={1.6} />
              </div>
              <div>
                <h2 className="contact-card__title">Fastest: WhatsApp</h2>
                <p className="contact-card__text">
                  Message us directly for open time slots, guidance, and current pricing.
                </p>
                <a
                  href={getWhatsAppLink(siteConfig.defaultWhatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-card__link"
                >
                  Chat on WhatsApp ({siteConfig.phoneDisplay})
                </a>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-card__icon" aria-hidden="true">
                <Phone size={20} strokeWidth={1.6} />
              </div>
              <div>
                <h2 className="contact-card__title">Call Directly</h2>
                <p className="contact-card__text">Speak with us about your preferred visit day.</p>
                <a href={siteConfig.phoneHref} className="contact-card__link">
                  {siteConfig.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-card__icon" aria-hidden="true">
                <Mail size={20} strokeWidth={1.6} />
              </div>
              <div>
                <h2 className="contact-card__title">Email Enquiry</h2>
                <p className="contact-card__text">Send your preferred service and date by email.</p>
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
                <p className="contact-card__text">{siteConfig.fullAddress}</p>
                <Link to="/contact-us#location" className="contact-card__link">
                  View Map &amp; Directions
                </Link>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-card__icon" aria-hidden="true">
                <Clock size={20} strokeWidth={1.6} />
              </div>
              <div>
                <h2 className="contact-card__title">Opening Hours</h2>
                <p className="contact-card__text">{siteConfig.openingHoursDisplay}</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={90} className="contact-form-wrap">
            <span className="eyebrow">Appointment Form</span>
            <h2 className="contact-form-title">Prepare Your Enquiry</h2>
            <p className="contact-form-subtitle">
              Choose your preferred experience below and send it straight through WhatsApp or your
              email app. Checking rates first? See our{' '}
              <Link to="/spa-price-jaipur" className="text-link">
                pricing guide
              </Link>
              .
            </p>
            <EnquiryForm />
          </Reveal>
        </div>
      </section>

      <FaqSection
        eyebrow="Booking Help"
        title="Before You Arrive"
        items={bookingFaqs}
        surface="beige"
      />
    </>
  );
}
