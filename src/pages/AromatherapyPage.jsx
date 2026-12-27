import React from 'react';
import { Link } from 'react-router-dom';
import { Check, Flower2, Leaf, MessageCircle, Wind } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import CtaBand from '../components/CtaBand';
import { brandImages } from '../data/services';
import { getWhatsAppLink } from '../config/siteConfig';
import './InnerPages.css';

const aromaNotes = [
  {
    icon: Flower2,
    title: 'Lavender',
    text: 'A classic, softly floral botanical note traditionally chosen for quiet evening unwinding and calm ambience.',
  },
  {
    icon: Wind,
    title: 'Eucalyptus',
    text: 'A crisp, airy herbal aroma that brings a refreshing, clarifying feeling to calm spa rooms.',
  },
  {
    icon: Leaf,
    title: 'Warm Wood & Herbal Notes',
    text: 'Grounded, earthy scents such as sandalwood and rosemary inspired by quiet natural spaces.',
  },
];

export default function AromatherapyPage() {
  return (
    <>
      <Seo
        title="Aromatherapy in Jaipur | Vaishali Nagar – Aaranya Spa"
        description="Calm your senses with botanical aromatherapy in Jaipur at Aaranya Spa, Vaishali Nagar. Gentle massage paired with lavender, eucalyptus & warm notes."
        path="/aromatherapy"
        serviceName="Aromatherapy"
      />

      <PageHero
        eyebrow="Sensory Wellness"
        title="Aromatherapy"
        subtitle="A calm, enveloping experience blending gentle rhythmic touch with soothing natural botanical aromas in Vaishali Nagar, Jaipur."
        breadcrumbLabel="Aromatherapy"
        image={brandImages.aromatherapy}
        imageAlt="Amber essential oil bottles, dried lavender, eucalyptus stems, sandalwood, and ivory diffuser at Aaranya Spa Jaipur"
      />

      <section className="section section-ivory">
        <div className="container detail-split">
          <Reveal className="detail-split__media">
            <img
              src={brandImages.aromatherapy}
              alt="Natural aromatherapy oils and fresh botanicals prepared on a limestone table at Aaranya Spa"
              loading="lazy"
              decoding="async"
              width="720"
              height="540"
            />
          </Reveal>

          <Reveal delay={80} className="detail-split__body">
            <span className="eyebrow">Gentle Botanical Care</span>
            <h2 className="detail-split__title">Quiet the Senses Through Scent &amp; Touch</h2>
            <div className="prose-stack">
              <p>
                Scent carries an immediate, gentle way of signalling the mind to slow down. Our
                aromatherapy sessions pair subtle, pleasing natural aromas with calm, flowing
                massage to foster unhurried relaxation.
              </p>
              <p>
                Because aroma preferences are deeply personal, we always ask what feels comfortable
                and pleasant to you—and welcome guests to let us know about any scent sensitivities
                ahead of time.
              </p>
            </div>
            <ul className="detail-list">
              <li>
                <Check size={17} strokeWidth={2} aria-hidden="true" />
                <span>Fragrance preferences checked calmly before the session</span>
              </li>
              <li>
                <Check size={17} strokeWidth={2} aria-hidden="true" />
                <span>Subtle diffusion—never overpowering or synthetic</span>
              </li>
              <li>
                <Check size={17} strokeWidth={2} aria-hidden="true" />
                <span>Note: Offered strictly as a relaxation wellness experience, not medical care</span>
              </li>
            </ul>
            <div className="detail-actions">
              <a
                href={getWhatsAppLink(
                  'Hello Aaranya Spa, I would like to enquire about Aromatherapy sessions in Jaipur.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <MessageCircle size={16} strokeWidth={1.8} aria-hidden="true" />
                <span>Enquire for Aromatherapy</span>
              </a>
              <Link to="/swedish-massage-jaipur" className="btn btn-outline">
                <span>View Swedish Massage</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section-beige">
        <div className="container">
          <Reveal className="section-header centered">
            <span className="eyebrow">Botanical Palette</span>
            <h2 className="section-title">Classic Calming Aroma Notes</h2>
            <p className="section-subtitle">
              A glimpse into the gentle botanical scent families that inspire our tranquil rooms.
            </p>
          </Reveal>

          <div className="grid-3">
            {aromaNotes.map((note, idx) => {
              const Icon = note.icon;
              return (
                <Reveal key={note.title} delay={idx * 70} className="feature-card">
                  <div className="feature-card__icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.55} />
                  </div>
                  <h3>{note.title}</h3>
                  <p>{note.text}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Book Your Session"
        title="Experience calm aromatherapy in Jaipur"
        description="Contact us directly to enquire about session availability, gentle aroma choices, and bookings."
        whatsappMessage="Hello Aaranya Spa, I would like to enquire about Aromatherapy in Jaipur."
      />
    </>
  );
}
