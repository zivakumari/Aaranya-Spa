import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Clock,
  Feather,
  Leaf,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  Sun,
} from 'lucide-react';
import Seo from '../components/Seo';
import Reveal from '../components/Reveal';
import ServiceCard from '../components/ServiceCard';
import TestimonialsSection from '../components/TestimonialsSection';
import GallerySection from '../components/GallerySection';
import EnquiryForm from '../components/EnquiryForm';
import { brandImages, galleryItems, services } from '../data/services';
import { getWhatsAppLink, siteConfig } from '../config/siteConfig';
import './HomePage.css';

const pillars = [
  {
    icon: Leaf,
    title: 'Nature-Inspired Calm',
    description:
      'Rooted in natural warmth, gentle botanical aromas, and unhurried stillness rather than noise or clutter.',
  },
  {
    icon: Feather,
    title: 'Thoughtful Personal Comfort',
    description:
      'Before every session, pressure, aroma, and comfort preferences are checked gently so the experience feels truly yours.',
  },
  {
    icon: Sun,
    title: 'Subtle Rajasthani Elegance',
    description:
      'Soft ivory tones, warm beige textures, and calm forest greens bring a serene sense of place to Jaipur.',
  },
  {
    icon: MessageCircle,
    title: 'Direct, Simple Booking',
    description:
      'Speak directly with us on WhatsApp, phone, or email for timings, pricing details, and session guidance.',
  },
];

const ritualSteps = [
  {
    number: '01',
    title: 'Arrive & Unwind',
    description:
      'Step away from Jaipur’s busy pace into a quiet, softly lit sanctuary designed to slow the senses.',
  },
  {
    number: '02',
    title: 'Quiet Consultation',
    description:
      'Share areas of tension, aroma notes you enjoy, and the level of comfort you prefer for your session.',
  },
  {
    number: '03',
    title: 'Restorative Ritual',
    description:
      'Enjoy an unhurried massage, aromatherapy, couple session, or body spa treatment at your own rhythm.',
  },
  {
    number: '04',
    title: 'Gentle Return',
    description:
      'Take a quiet moment afterwards to settle, hydrate, and step back into the day feeling grounded.',
  },
];

export default function HomePage() {
  return (
    <>
      <Seo
        title="Aaranya Spa – Jaipur | Wellness & Massage Spa in Jaipur"
        description="Aaranya Spa is a peaceful wellness spa in Jaipur offering Swedish massage, deep tissue massage, aromatherapy, couple spa, relaxation massage, and body spa treatments. Relax. Rejuvenate. Rediscover Yourself."
        path="/"
      />

      {/* Hero Section */}
      <section className="hero">
        <div className="hero__bg">
          <img
            src={brandImages.heroSpa}
            alt="Serene sunlit Aaranya Spa sanctuary room in Jaipur with arched ivory wall, teak massage bed, and fresh jasmine bowl"
            width="1600"
            height="900"
            fetchPriority="high"
            decoding="async"
          />
          <div className="hero__overlay" aria-hidden="true" />
        </div>

        <div className="container hero__content">
          <p className="hero__eyebrow">Aaranya Spa · Jaipur, Rajasthan</p>
          <h1 className="hero__title">
            A Quiet Sanctuary for <em>Mind, Body &amp; Soul</em>
          </h1>
          <p className="hero__tagline">{siteConfig.tagline}</p>
          <p className="hero__desc">
            A calm, nature-inspired wellness spa in Jaipur thoughtfully designed for restorative
            massage therapies, gentle aromatherapy, shared couple sessions, and unhurried body care.
          </p>

          <div className="hero__actions">
            <Link to="/contact-us#booking" className="btn btn-light">
              <span>Book an Enquiry</span>
              <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
            </Link>
            <a
              href={getWhatsAppLink(
                'Hello Aaranya Spa, I would like to enquire about available spa treatments in Jaipur.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-light"
            >
              <MessageCircle size={16} strokeWidth={1.8} aria-hidden="true" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </section>

      {/* About Introduction */}
      <section className="section section-ivory">
        <div className="container grid-2 home-about">
          <Reveal className="home-about__media">
            <div className="arch-frame arch-frame-outline home-about__arch">
              <img
                src={brandImages.aboutSanctuary}
                alt="Calm sandstone arched corridor lined with lush greenery inside a peaceful wellness spa in Jaipur"
                loading="lazy"
                decoding="async"
                width="760"
                height="570"
              />
            </div>
          </Reveal>

          <Reveal delay={100} className="home-about__content">
            <span className="eyebrow">About Aaranya Spa</span>
            <h2 className="section-title">Calm Drawn from Nature, Crafted for Jaipur</h2>
            <div className="prose-stack">
              <p>
                Inspired by the quiet grace of natural forests and subtle Rajasthani warmth,{' '}
                <strong>Aaranya Spa</strong> was conceived as a gentle pause in the middle of
                everyday life. Every detail—from warm ivory plaster and earthy beige textiles to
                calming botanical aromas—invites you to exhale.
              </p>
              <p>
                Whether you are seeking a soothing massage spa in Jaipur after a long week, a quiet
                couple spa experience, or a restorative body treatment, our focus stays simple:
                thoughtful ambience, unhurried care, and respectful personal comfort.
              </p>
            </div>
            <div className="home-about__actions">
              <Link to="/about-us" className="btn btn-outline">
                <span>Discover Our Philosophy</span>
                <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="divider-line" aria-hidden="true" />

      {/* Popular Spa Services */}
      <section className="section section-beige" id="services">
        <div className="container">
          <Reveal className="section-header centered">
            <span className="eyebrow">Our Offerings</span>
            <h2 className="section-title">Popular Spa Services</h2>
            <p className="section-subtitle">
              Choose from six calm, restorative experiences designed around relaxation and natural
              well-being. Current session details and pricing are shared personally on enquiry.
            </p>
          </Reveal>

          <div className="grid-3">
            {services.map((service, idx) => (
              <Reveal key={service.id} delay={(idx % 3) * 80}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>

          <Reveal className="home-services__footer">
            <Link to="/services" className="text-link">
              <span>View all services &amp; categories</span>
              <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section section-ivory">
        <div className="container">
          <Reveal className="section-header centered">
            <span className="eyebrow">Why Choose Us</span>
            <h2 className="section-title">An Approach Grounded in Simplicity &amp; Care</h2>
            <p className="section-subtitle">
              We focus on the quiet essentials that make a wellness spa in Jaipur feel genuinely
              restorative—calm spaces, attentive listening, and natural elegance.
            </p>
          </Reveal>

          <div className="grid-4">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={idx * 70} className="pillar-card">
                  <div className="pillar-card__icon" aria-hidden="true">
                    <Icon size={22} strokeWidth={1.5} />
                  </div>
                  <h3 className="pillar-card__title">{pillar.title}</h3>
                  <p className="pillar-card__desc">{pillar.description}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Relaxation & Wellness Experience */}
      <section className="section section-forest experience-section">
        <div className="container">
          <div className="experience-layout">
            <Reveal className="experience-intro">
              <span className="eyebrow experience-eyebrow">The Experience</span>
              <h2 className="section-title">An Unhurried Rhythm of Rest</h2>
              <p className="section-subtitle">
                From your very first message to the quiet moments after your session, Aaranya Spa is
                shaped around stillness, comfort, and ease.
              </p>
              <div className="experience-image">
                <img
                  src={brandImages.relaxation}
                  alt="Quiet spa lounge daybed dressed in ivory linen with a ceramic cup of herbal tea"
                  loading="lazy"
                  decoding="async"
                  width="680"
                  height="510"
                />
              </div>
            </Reveal>

            <div className="experience-steps">
              {ritualSteps.map((step, idx) => (
                <Reveal key={step.number} delay={idx * 80} className="experience-step">
                  <span className="experience-step__num">{step.number}</span>
                  <div>
                    <h3 className="experience-step__title">{step.title}</h3>
                    <p className="experience-step__desc">{step.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Customer Testimonials (Honest, no fabricated reviews) */}
      <TestimonialsSection />

      {/* Gallery */}
      <section className="section section-ivory">
        <div className="container">
          <Reveal className="section-header centered">
            <span className="eyebrow">Atmosphere</span>
            <h2 className="section-title">Inside the Calm</h2>
            <p className="section-subtitle">
              Earthy textures, soft morning light, natural botanicals, and quiet corners inspired by
              Jaipur’s serene aesthetic. Tap any photograph to view it closer.
            </p>
          </Reveal>

          <Reveal>
            <GallerySection items={galleryItems} />
          </Reveal>
        </div>
      </section>

      {/* Contact & Booking Section */}
      <section className="section section-beige home-booking" id="booking">
        <div className="container">
          <div className="home-booking__grid">
            <Reveal className="home-booking__info">
              <span className="eyebrow">Contact &amp; Booking</span>
              <h2 className="section-title">Arrange Your Visit to Aaranya Spa</h2>
              <p className="section-subtitle">
                Send us an enquiry directly using the form, WhatsApp, phone, or email. We will
                gladly share available appointment timings, treatment details, and directions in
                Jaipur.
              </p>

              <ul className="home-booking__list">
                <li>
                  <Phone size={18} strokeWidth={1.6} aria-hidden="true" />
                  <div>
                    <span className="home-booking__label">Phone</span>
                    <a href={siteConfig.phoneHref}>{siteConfig.phoneDisplay}</a>
                  </div>
                </li>
                <li>
                  <MessageCircle size={18} strokeWidth={1.6} aria-hidden="true" />
                  <div>
                    <span className="home-booking__label">WhatsApp</span>
                    <a
                      href={getWhatsAppLink(
                        'Hello Aaranya Spa, I would like to enquire about booking a session in Jaipur.'
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Chat on WhatsApp ({siteConfig.phoneDisplay})
                    </a>
                  </div>
                </li>
                <li>
                  <Mail size={18} strokeWidth={1.6} aria-hidden="true" />
                  <div>
                    <span className="home-booking__label">Email</span>
                    <a href={siteConfig.emailHref}>{siteConfig.email}</a>
                  </div>
                </li>
                <li>
                  <MapPin size={18} strokeWidth={1.6} aria-hidden="true" />
                  <div>
                    <span className="home-booking__label">Location</span>
                    <span>{siteConfig.locationSummary}</span>
                  </div>
                </li>
                <li>
                  <Clock size={18} strokeWidth={1.6} aria-hidden="true" />
                  <div>
                    <span className="home-booking__label">Timings</span>
                    <span>{siteConfig.openingHoursDisplay}</span>
                  </div>
                </li>
              </ul>

              <div className="home-booking__specialty-links">
                <span className="home-booking__sublabel">
                  <Sparkles size={14} strokeWidth={1.6} aria-hidden="true" />
                  Quick Links
                </span>
                <div className="home-booking__chips">
                  <Link to="/massage-therapy">Massage Therapy</Link>
                  <Link to="/couple-spa">Couple Spa</Link>
                  <Link to="/body-massage">Body Massage</Link>
                  <Link to="/aromatherapy">Aromatherapy</Link>
                </div>
              </div>
            </Reveal>

            <Reveal delay={90}>
              <EnquiryForm compact />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
