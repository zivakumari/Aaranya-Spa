import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Heart, Sparkles, Compass, MapPin } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import CtaBand from '../components/CtaBand';
import { brandImages } from '../data/services';
import { siteConfig } from '../config/siteConfig';
import './InnerPages.css';

const values = [
  {
    icon: Leaf,
    title: 'Rooted in Nature',
    text: 'Inspired by the quiet calm of natural greenery, warm earth tones, and unhurried seasonal rhythms.',
  },
  {
    icon: Heart,
    title: 'Respect & Comfort First',
    text: 'Every guest experience begins with listening to personal comfort levels, pressure preferences, and pace.',
  },
  {
    icon: Sparkles,
    title: 'Understated Elegance',
    text: 'Clean ivory spaces, natural textures, and subtle Rajasthani architectural warmth without unnecessary excess.',
  },
  {
    icon: Compass,
    title: 'Transparent Hospitality',
    text: 'Honest communication around services, timings, and availability—no inflated claims or surprises.',
  },
];

export default function AboutPage() {
  return (
    <>
      <Seo
        title="About Aaranya Spa | Wellness Spa in Vaishali Nagar"
        description="Discover Aaranya Spa in Nemi Nagar, Vaishali Nagar, Jaipur—a serene wellness spa built around nature-inspired calm, comfort, and honest hospitality."
        path="/about-us"
      />

      <PageHero
        eyebrow="Our Story"
        title="About Aaranya Spa"
        subtitle={`${siteConfig.tagline} A peaceful wellness spa in Vaishali Nagar, Jaipur inspired by nature and quiet hospitality.`}
        breadcrumbLabel="About Us"
        image={brandImages.aboutSanctuary}
        imageAlt="Warm sandstone arches and lush indoor greenery welcoming guests at Aaranya Spa in Vaishali Nagar, Jaipur"
      />

      <section className="section section-ivory">
        <div className="container detail-split">
          <Reveal className="detail-split__media">
            <img
              src={brandImages.heroSpa}
              alt="Peaceful Aaranya Spa treatment room with arched lime-plaster wall and natural light in Vaishali Nagar, Jaipur"
              loading="lazy"
              decoding="async"
              width="720"
              height="540"
            />
          </Reveal>

          <Reveal delay={90} className="detail-split__body">
            <span className="eyebrow">Philosophy</span>
            <h2 className="detail-split__title">A Gentle Pause in Vaishali Nagar, Jaipur</h2>
            <div className="prose-stack">
              <p>
                The word <em>Aaranya</em> draws from the serenity of quiet forests—spaces where the
                rush softens, breathing slows, and attention returns gently to the present moment.
              </p>
              <p>
                Located on Gandhi Path Rd in Nemi Nagar, Vaishali Nagar, Jaipur, Aaranya Spa is
                built on a simple idea: genuine relaxation does not require loud ornament or crowded
                schedules. It grows from calm rooms, thoughtful listening, natural botanical notes,
                and unhurried time.
              </p>
              <p>
                Whether you visit us on your own for a restorative massage or arrive together for a
                couple spa session, every detail is shaped around privacy, warmth, and comfort.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section-beige">
        <div className="container">
          <Reveal className="section-header centered">
            <span className="eyebrow">What Guides Us</span>
            <h2 className="section-title">Principles Behind Every Visit</h2>
            <p className="section-subtitle">
              Simple values that keep Aaranya Spa grounded, welcoming, and authentic.
            </p>
          </Reveal>

          <div className="grid-4">
            {values.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 70} className="feature-card">
                  <div className="feature-card__icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.55} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-ivory">
        <div className="container-narrow">
          <Reveal className="info-note">
            <strong style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
              <MapPin size={15} strokeWidth={1.8} aria-hidden="true" />
              Visit Us in Vaishali Nagar:
            </strong>{' '}
            {siteConfig.fullAddress}. Session timings and pricing details are shared directly when
            you enquire via phone, WhatsApp, or email.{' '}
            <Link to="/contact-us#location" className="text-link">
              View map &amp; directions
            </Link>{' '}
            or read our{' '}
            <Link to="/faq" className="text-link">
              frequently asked questions
            </Link>
            .
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Visit Aaranya Spa"
        title="Plan a calm moment for yourself in Vaishali Nagar"
        description="Speak with us directly to learn about our treatments, preferred timings, and booking details."
      />
    </>
  );
}
