import React from 'react';
import { Link } from 'react-router-dom';
import { Check, Heart, MessageCircle, Sparkles, Clock } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import FaqSection from '../components/FaqSection';
import CtaBand from '../components/CtaBand';
import { brandImages } from '../data/services';
import { coupleSpaFaqs } from '../data/faqs';
import { getWhatsAppLink } from '../config/siteConfig';
import './InnerPages.css';

const coupleHighlights = [
  {
    icon: Heart,
    title: 'Shared Quiet Time',
    text: 'Slow down together in a peaceful, softly lit setting away from daily schedules and screens.',
  },
  {
    icon: Sparkles,
    title: 'Individual Comfort',
    text: 'Each guest may share personal preferences for pressure and soothing aroma notes before beginning.',
  },
  {
    icon: Clock,
    title: 'Unhurried Appointments',
    text: 'We share exact available slots and session options directly so you can plan your day comfortably.',
  },
];

export default function CoupleSpaPage() {
  return (
    <>
      <Seo
        title="Couple Spa in Jaipur | Vaishali Nagar – Aaranya Spa"
        description="Share quiet relaxation at our couple spa in Vaishali Nagar, Jaipur. Calm, private ambience for two guests at Aaranya Spa on Gandhi Path Rd, Nemi Nagar."
        path="/couple-spa"
        serviceName="Couple Spa"
        faqs={coupleSpaFaqs}
      />

      <PageHero
        eyebrow="Shared Serenity"
        title="Couple Spa in Jaipur"
        subtitle="A calm, understated shared ritual in Vaishali Nagar where two guests can unwind side by side in warm natural surroundings."
        breadcrumbLabel="Couple Spa"
        image={brandImages.coupleSpa}
        imageAlt="Private couple spa suite in Vaishali Nagar, Jaipur with two teak massage beds dressed in ivory and sand linens"
      />

      <section className="section section-ivory">
        <div className="container detail-split">
          <Reveal className="detail-split__media">
            <img
              src={brandImages.coupleSpa}
              alt="Peaceful side-by-side massage beds with rose petals and linen drapes at Aaranya Spa Jaipur"
              loading="lazy"
              decoding="async"
              width="720"
              height="540"
            />
          </Reveal>

          <Reveal delay={90} className="detail-split__body">
            <span className="eyebrow">A Quiet Escape for Two</span>
            <h2 className="detail-split__title">Designed for Presence &amp; Stillness</h2>
            <div className="prose-stack">
              <p>
                Whether marking an anniversary, welcoming a quiet weekend, or simply spending
                unhurried time together, our couple massage experience invites both guests to step
                away from the noise of the city and share calm side by side.
              </p>
              <p>
                Warm ivory linens, subtle Rajasthani earth tones, and soft botanical aromas create
                an atmosphere that feels natural, restful, and quietly special.
              </p>
            </div>
            <ul className="detail-list">
              <li>
                <Check size={17} strokeWidth={2} aria-hidden="true" />
                <span>Personal comfort and aroma notes discussed prior to the session</span>
              </li>
              <li>
                <Check size={17} strokeWidth={2} aria-hidden="true" />
                <span>Ideal for anniversaries, quiet getaways, and thoughtful gifting</span>
              </li>
              <li>
                <Check size={17} strokeWidth={2} aria-hidden="true" />
                <span>Availability and pricing shared directly upon enquiry</span>
              </li>
            </ul>
            <div className="detail-actions">
              <a
                href={getWhatsAppLink(
                  'Hello Aaranya Spa, I would like to enquire about a Couple Spa session in Jaipur.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <MessageCircle size={16} strokeWidth={1.8} aria-hidden="true" />
                <span>Enquire for Couple Spa</span>
              </a>
              <Link to="/aromatherapy" className="btn btn-outline">
                <span>Explore Aromatherapy</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section-beige">
        <div className="container">
          <div className="grid-3">
            {coupleHighlights.map((item, idx) => {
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

      <FaqSection
        eyebrow="Couple Spa FAQs"
        title="Questions About Couple Spa Visits"
        items={coupleSpaFaqs}
        surface="ivory"
      />

      <CtaBand
        eyebrow="Plan Together"
        title="Enquire about your couple spa visit"
        description="Reach out on WhatsApp, phone, or email to check upcoming availability for two guests in Jaipur."
        whatsappMessage="Hello Aaranya Spa, I would like to check availability for a Couple Spa session in Jaipur."
      />
    </>
  );
}
