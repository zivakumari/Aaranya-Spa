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
import MapSection from '../components/MapSection';
import FaqSection from '../components/FaqSection';
import { brandImages, homepageGalleryItems, services } from '../data/services';
import { homeFaqs } from '../data/faqs';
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
    title: 'Comfortable Environment',
    description:
      'Before every session, pressure, aroma, and comfort preferences are checked gently so the experience feels truly yours.',
  },
  {
    icon: Sun,
    title: 'Serene Vaishali Nagar Setting',
    description:
      'Soft ivory tones, warm beige textures, and calm forest greens bring a peaceful wellness atmosphere to Vaishali Nagar, Jaipur.',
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
      'Step away from Jaipur’s busy pace into a quiet, softly lit sanctuary in Vaishali Nagar designed to slow the senses.',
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
      'Enjoy an unhurried massage, aromatherapy, couple spa session, or body spa treatment at your own rhythm.',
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
        title="Aaranya Spa – Spa in Vaishali Nagar, Jaipur | Gandhi Path"
        description="Relax at Aaranya Spa in Nemi Nagar, Vaishali Nagar, Jaipur near Gandhi Path Rd. Enjoy massage therapy, aromatherapy, couple spa & body spa care."
        path="/"
        faqs={homeFaqs}
      />

      {/* Hero Section */}
      <section className="hero">
        <div className="hero__bg">
          <img
            src={brandImages.heroSpa}
            alt="Serene sunlit Aaranya Spa massage room in Vaishali Nagar, Jaipur with arched ivory wall, teak massage bed, and fresh jasmine bowl"
            width="1600"
            height="900"
            fetchPriority="high"
            decoding="async"
          />
          <div className="hero__overlay" aria-hidden="true" />
        </div>

        <div className="container hero__content">
          <p className="hero__eyebrow">Aaranya Spa · Vaishali Nagar, Jaipur</p>
          <h1 className="hero__title">
            Experience Peace, Relaxation &amp; Wellness at <em>Aaranya Spa</em>
          </h1>
          <p className="hero__tagline">{siteConfig.tagline}</p>
          <p className="hero__desc">
            Discover a relaxing wellness experience in Vaishali Nagar, Jaipur. Take a break from
            your busy routine and rediscover your inner balance.
          </p>

          <div className="hero__actions">
            <Link to="/contact-us#booking" className="btn btn-light">
              <span>Book Appointment</span>
              <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
            </Link>
            <Link to="/services" className="btn btn-outline-light">
              <span>Explore Services</span>
            </Link>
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
                alt="Calm sandstone arched corridor lined with lush greenery inside Aaranya Spa in Vaishali Nagar, Jaipur"
                loading="lazy"
                decoding="async"
                width="760"
                height="570"
              />
            </div>
          </Reveal>

          <Reveal delay={100} className="home-about__content">
            <span className="eyebrow">About Aaranya Spa</span>
            <h2 className="section-title">A Peaceful Wellness Destination in Vaishali Nagar</h2>
            <div className="prose-stack">
              <p>
                Inspired by the quiet grace of natural forests and subtle Rajasthani warmth,{' '}
                <strong>Aaranya Spa</strong> offers a calm sanctuary on Gandhi Path Rd in Nemi
                Nagar, Vaishali Nagar, Jaipur. Every detail—from warm ivory plaster and earthy beige
                textiles to gentle botanical aromas—invites you to exhale.
              </p>
              <p>
                Whether you are searching for a soothing massage spa in Vaishali Nagar, a calm spa
                near Gandhi Path Jaipur, or a private couple spa in Jaipur, our focus stays simple:
                thoughtful ambience, unhurried care, and respectful comfort.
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

      {/* Our Services */}
      <section className="section section-beige" id="services">
        <div className="container">
          <Reveal className="section-header centered">
            <span className="eyebrow">Our Services</span>
            <h2 className="section-title">Restorative Spa Experiences</h2>
            <p className="section-subtitle">
              Choose from six calm wellness experiences designed around relaxation and balance in
              Vaishali Nagar, Jaipur. Current session details and pricing are shared directly on
              enquiry.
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

      {/* Why Choose Aaranya Spa */}
      <section className="section section-ivory">
        <div className="container">
          <Reveal className="section-header centered">
            <span className="eyebrow">Why Choose Aaranya Spa</span>
            <h2 className="section-title">An Approach Grounded in Calm &amp; Care</h2>
            <p className="section-subtitle">
              We focus on the quiet essentials that make a wellness spa in Vaishali Nagar, Jaipur
              feel genuinely restorative—peaceful rooms, attentive listening, and natural warmth.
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

      {/* Testimonials (Honest, no fabricated reviews) */}
      <TestimonialsSection />

      {/* Gallery */}
      <section className="section section-ivory">
        <div className="container">
          <Reveal className="section-header centered">
            <span className="eyebrow">Gallery</span>
            <h2 className="section-title">Inside the Calm</h2>
            <p className="section-subtitle">
              A look at our massage room, spa interiors, reception area, relaxation environment, and
              couple spa setup in Vaishali Nagar, Jaipur. Tap any photo to view closer.
            </p>
          </Reveal>

          <Reveal>
            <GallerySection items={homepageGalleryItems} />
          </Reveal>

          <Reveal className="home-services__footer">
            <Link to="/gallery" className="text-link">
              <span>View full spa gallery</span>
              <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
            </Link>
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
                Send us a booking enquiry directly using the form, WhatsApp, phone, or email. We
                will gladly confirm available appointment timings and guide you to our Vaishali
                Nagar, Jaipur space.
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
                      href={getWhatsAppLink(siteConfig.defaultWhatsappMessage)}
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
                    <span className="home-booking__label">Address</span>
                    <a
                      href={siteConfig.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {siteConfig.fullAddress}
                    </a>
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
                  Explore Services
                </span>
                <div className="home-booking__chips">
                  <Link to="/massage-therapy">Massage Therapy</Link>
                  <Link to="/swedish-massage-jaipur">Swedish Massage</Link>
                  <Link to="/deep-tissue-massage-jaipur">Deep Tissue</Link>
                  <Link to="/couple-spa">Couple Spa</Link>
                  <Link to="/body-massage">Body Massage</Link>
                  <Link to="/aromatherapy">Aromatherapy</Link>
                  <Link to="/faq">FAQs</Link>
                </div>
              </div>
            </Reveal>

            <Reveal delay={90}>
              <EnquiryForm compact />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Google Maps Integration */}
      <MapSection surface="ivory" />

      {/* Frequently Asked Questions */}
      <FaqSection
        eyebrow="FAQs"
        title="Frequently Asked Questions"
        subtitle="Quick answers about visiting Aaranya Spa in Nemi Nagar, Vaishali Nagar, Jaipur."
        items={homeFaqs}
        surface="beige"
      />
    </>
  );
}
