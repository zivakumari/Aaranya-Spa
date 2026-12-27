import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Feather, MessageCircle, Sparkles, Sun } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import FaqSection from '../components/FaqSection';
import CtaBand from '../components/CtaBand';
import { brandImages } from '../data/services';
import { swedishFaqs } from '../data/faqs';
import { getWhatsAppLink, siteConfig } from '../config/siteConfig';
import './InnerPages.css';

const swedishHighlights = [
  {
    icon: Feather,
    title: 'Smooth, Flowing Rhythm',
    text: 'Long, gentle strokes glide steadily across the back, shoulders, arms, and legs to calm daily restlessness.',
  },
  {
    icon: Sun,
    title: 'Comfort-First Pressure',
    text: 'Typically light to medium pressure, adjusted calmly to what feels peaceful and easy for your body.',
  },
  {
    icon: Sparkles,
    title: 'Warm Botanical Oils',
    text: 'Natural oil feel paired with quiet lighting and clean ivory linens in our Vaishali Nagar spa rooms.',
  },
];

export default function SwedishMassagePage() {
  return (
    <>
      <Seo
        title="Swedish Massage in Jaipur | Vaishali Nagar – Aaranya"
        description="Ease everyday tension with gentle Swedish massage in Jaipur at Aaranya Spa, Vaishali Nagar. Flowing strokes, warm oils, and unhurried relaxation."
        path="/swedish-massage-jaipur"
        serviceName="Swedish Massage"
        faqs={swedishFaqs}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Massage Therapy', path: '/massage-therapy' },
          { name: 'Swedish Massage', path: '/swedish-massage-jaipur' },
        ]}
      />

      <PageHero
        eyebrow="Massage Therapy · Vaishali Nagar"
        title="Swedish Massage in Jaipur"
        subtitle="A calm, classic full-body massage using long, flowing strokes and warm botanical oils to help you slow down at Aaranya Spa on Gandhi Path Rd."
        breadcrumbLabel="Swedish Massage"
        parentBreadcrumb={{ label: 'Massage Therapy', to: '/massage-therapy' }}
        image={brandImages.swedish}
        imageAlt="Folded ivory cotton towels, golden botanical oil bottle, and eucalyptus stems prepared for Swedish massage at Aaranya Spa in Vaishali Nagar, Jaipur"
      />

      <section className="section section-ivory">
        <div className="container detail-split">
          <Reveal className="detail-split__media">
            <img
              src={brandImages.swedish}
              alt="Peaceful Swedish massage preparation with warm linen towels and botanical oil in Nemi Nagar, Vaishali Nagar, Jaipur"
              loading="lazy"
              decoding="async"
              width="720"
              height="540"
            />
          </Reveal>

          <Reveal delay={80} className="detail-split__body">
            <span className="eyebrow">Gentle Full-Body Calm</span>
            <h2 className="detail-split__title">An Unhurried Reset for Body &amp; Mind</h2>
            <div className="prose-stack">
              <p>
                If you are searching for a soothing <strong>Swedish massage in Jaipur</strong>,
                this timeless style is one of the most welcoming ways to unwind. Rather than sharp
                or rushed movements, Swedish massage centres on steady, rhythmic strokes that invite
                tired shoulders and busy thoughts to soften gradually.
              </p>
              <p>
                Located in <strong>Nemi Nagar, Vaishali Nagar</strong> near{' '}
                <strong>Gandhi Path Rd</strong>, Aaranya Spa prepares every room quietly so you
                can step away from traffic, screens, and packed weekly schedules.
              </p>
            </div>
            <ul className="detail-list">
              <li>
                <Check size={17} strokeWidth={2} aria-hidden="true" />
                <span>Ideal for first-time spa guests seeking calm, approachable care</span>
              </li>
              <li>
                <Check size={17} strokeWidth={2} aria-hidden="true" />
                <span>Light-to-medium comfort pressure checked before you begin</span>
              </li>
              <li>
                <Check size={17} strokeWidth={2} aria-hidden="true" />
                <span>Available as a quiet solo session or paired with a couple spa enquiry</span>
              </li>
            </ul>
            <div className="detail-actions">
              <a
                href={getWhatsAppLink(
                  'Hello Aaranya Spa, I would like to enquire about Swedish Massage in Vaishali Nagar, Jaipur.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <MessageCircle size={16} strokeWidth={1.8} aria-hidden="true" />
                <span>Enquire for Swedish Massage</span>
              </a>
              <Link to="/deep-tissue-massage-jaipur" className="btn btn-outline">
                <span>Compare Deep Tissue</span>
                <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section-beige">
        <div className="container">
          <Reveal className="section-header centered">
            <span className="eyebrow">What Makes It Special</span>
            <h2 className="section-title">What to Expect During Your Visit</h2>
            <p className="section-subtitle">
              A simple, thoughtful rhythm created around relaxation and personal comfort in
              Vaishali Nagar, Jaipur.
            </p>
          </Reveal>

          <div className="grid-3">
            {swedishHighlights.map((item, idx) => {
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
        <div className="container detail-split detail-split--reverse">
          <Reveal className="detail-split__media">
            <img
              src={brandImages.relaxation}
              alt="Quiet spa lounge daybed with ivory linen and warm herbal tea at Aaranya Spa in Vaishali Nagar, Jaipur"
              loading="lazy"
              decoding="async"
              width="720"
              height="540"
            />
          </Reveal>

          <Reveal delay={80} className="detail-split__body">
            <span className="eyebrow">Explore Related Experiences</span>
            <h2 className="detail-split__title">Pair or Compare with Other Rituals</h2>
            <div className="prose-stack">
              <p>
                Not sure whether Swedish massage matches how you feel today? Explore our slower{' '}
                <Link to="/deep-tissue-massage-jaipur" className="text-link">
                  deep tissue massage in Jaipur
                </Link>{' '}
                for focused pressure, add soothing botanical scents with{' '}
                <Link to="/aromatherapy" className="text-link">
                  aromatherapy
                </Link>
                , or browse our full{' '}
                <Link to="/body-massage" className="text-link">
                  body massage &amp; spa treatments
                </Link>
                .
              </p>
              <p>
                Visit us at <strong>{siteConfig.fullAddress}</strong>. Session timings and pricing
                are shared directly upon enquiry.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <FaqSection
        eyebrow="Swedish Massage FAQs"
        title="Questions About Swedish Massage"
        items={swedishFaqs}
        surface="beige"
      />

      <CtaBand
        eyebrow="Book Your Pause"
        title="Arrange a Swedish massage in Vaishali Nagar"
        description="Speak directly with Aaranya Spa to check available times, comfort preferences, and pricing details."
        whatsappMessage="Hello Aaranya Spa, I would like to check availability for Swedish Massage in Vaishali Nagar, Jaipur."
      />
    </>
  );
}
