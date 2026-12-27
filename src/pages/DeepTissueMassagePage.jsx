import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Compass, Heart, MessageCircle, ShieldCheck } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import FaqSection from '../components/FaqSection';
import CtaBand from '../components/CtaBand';
import { brandImages } from '../data/services';
import { deepTissueFaqs } from '../data/faqs';
import { getWhatsAppLink, siteConfig } from '../config/siteConfig';
import './InnerPages.css';

const focusAreas = [
  {
    icon: Compass,
    title: 'Neck, Shoulders & Back',
    text: 'Steady, unhurried attention aimed at common tension zones after desk work, long drives, or demanding days.',
  },
  {
    icon: ShieldCheck,
    title: 'Guided Comfort Levels',
    text: 'Pressure is checked gently before and during your session—never rushed, abrupt, or forced.',
  },
  {
    icon: Heart,
    title: 'Calm Wellness Environment',
    text: 'Experience focused bodywork inside a serene, clean setting on Gandhi Path Rd in Vaishali Nagar, Jaipur.',
  },
];

export default function DeepTissueMassagePage() {
  return (
    <>
      <Seo
        title="Deep Tissue Massage in Jaipur | Vaishali Nagar – Aaranya"
        description="Release stubborn stiffness with deep tissue massage in Jaipur at Aaranya Spa, Vaishali Nagar. Slow, focused pressure tailored to your comfort level."
        path="/deep-tissue-massage-jaipur"
        serviceName="Deep Tissue Massage"
        faqs={deepTissueFaqs}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Massage Therapy', path: '/massage-therapy' },
          { name: 'Deep Tissue Massage', path: '/deep-tissue-massage-jaipur' },
        ]}
      />

      <PageHero
        eyebrow="Massage Therapy · Vaishali Nagar"
        title="Deep Tissue Massage in Jaipur"
        subtitle="Slow, grounded pressure focused on tired shoulders, back, and everyday stiffness—tailored thoughtfully to your personal comfort at Aaranya Spa."
        breadcrumbLabel="Deep Tissue Massage"
        parentBreadcrumb={{ label: 'Massage Therapy', to: '/massage-therapy' }}
        image={brandImages.deepTissue}
        imageAlt="Smooth dark basalt stones, herbal linen poultices, and amber oil bottle prepared for deep tissue massage at Aaranya Spa in Vaishali Nagar, Jaipur"
      />

      <section className="section section-ivory">
        <div className="container detail-split">
          <Reveal className="detail-split__media">
            <img
              src={brandImages.deepTissue}
              alt="Warm sandstone spa tray holding basalt stones and herbal linen compress poultices for deep tissue massage in Jaipur"
              loading="lazy"
              decoding="async"
              width="720"
              height="540"
            />
          </Reveal>

          <Reveal delay={80} className="detail-split__body">
            <span className="eyebrow">Focused &amp; Grounded</span>
            <h2 className="detail-split__title">Slow Pressure for Everyday Muscular Ease</h2>
            <div className="prose-stack">
              <p>
                A thoughtful <strong>deep tissue massage in Jaipur</strong> does not mean rushing
                through heavy pressure. At Aaranya Spa in <strong>Vaishali Nagar</strong>, the pace
                is intentionally slow and attentive—allowing tight shoulders, neck, and lower back
                areas to release comfortably while keeping the mind calm.
              </p>
              <p>
                Offered as a restorative wellness experience (never medical therapy), every visit
                starts with a brief conversation about the areas that feel tired and how firm you
                prefer your session to be.
              </p>
            </div>
            <ul className="detail-list">
              <li>
                <Check size={17} strokeWidth={2} aria-hidden="true" />
                <span>Well-suited after travel, heavy screen hours, or active weeks</span>
              </li>
              <li>
                <Check size={17} strokeWidth={2} aria-hidden="true" />
                <span>Pressure adjusted smoothly in conversation with your comfort</span>
              </li>
              <li>
                <Check size={17} strokeWidth={2} aria-hidden="true" />
                <span>Conveniently located near Gandhi Path Rd in Nemi Nagar, Jaipur</span>
              </li>
            </ul>
            <div className="detail-actions">
              <a
                href={getWhatsAppLink(
                  'Hello Aaranya Spa, I would like to enquire about Deep Tissue Massage in Vaishali Nagar, Jaipur.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <MessageCircle size={16} strokeWidth={1.8} aria-hidden="true" />
                <span>Enquire for Deep Tissue</span>
              </a>
              <Link to="/swedish-massage-jaipur" className="btn btn-outline">
                <span>Explore Swedish Massage</span>
                <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section-beige">
        <div className="container">
          <Reveal className="section-header centered">
            <span className="eyebrow">Key Focus Areas</span>
            <h2 className="section-title">How Our Deep Tissue Session Works</h2>
            <p className="section-subtitle">
              Balanced, attentive care crafted to help you step back into your week feeling lighter
              and more settled.
            </p>
          </Reveal>

          <div className="grid-3">
            {focusAreas.map((item, idx) => {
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
              src={brandImages.aboutSanctuary}
              alt="Peaceful sandstone arches and indoor greenery at Aaranya Spa in Vaishali Nagar, Jaipur"
              loading="lazy"
              decoding="async"
              width="720"
              height="540"
            />
          </Reveal>

          <Reveal delay={80} className="detail-split__body">
            <span className="eyebrow">Choosing the Right Pressure</span>
            <h2 className="detail-split__title">Deep Tissue vs. Swedish Massage</h2>
            <div className="prose-stack">
              <p>
                Choose <strong>deep tissue massage</strong> if you want slower, more focused touch
                on specific areas of everyday stiffness. If you prefer lighter, long flowing strokes
                for overall calm, our{' '}
                <Link to="/swedish-massage-jaipur" className="text-link">
                  Swedish massage in Jaipur
                </Link>{' '}
                or{' '}
                <Link to="/aromatherapy" className="text-link">
                  aromatherapy
                </Link>{' '}
                experience may feel even more welcoming.
              </p>
              <p>
                You can also view all{' '}
                <Link to="/massage-therapy" className="text-link">
                  massage therapy options
                </Link>{' '}
                or reach us directly at <strong>{siteConfig.fullAddress}</strong>.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <FaqSection
        eyebrow="Deep Tissue FAQs"
        title="Questions About Deep Tissue Massage"
        items={deepTissueFaqs}
        surface="beige"
      />

      <CtaBand
        eyebrow="Book Your Session"
        title="Check deep tissue massage availability in Jaipur"
        description="Call or message Aaranya Spa directly for available timings, comfort guidance, and pricing details."
        whatsappMessage="Hello Aaranya Spa, I would like to check availability for Deep Tissue Massage in Vaishali Nagar, Jaipur."
      />
    </>
  );
}
