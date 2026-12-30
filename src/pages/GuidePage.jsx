import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, MessageCircle, Sparkles } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import FaqSection from '../components/FaqSection';
import CtaBand from '../components/CtaBand';
import { guidePages } from '../data/richPages';
import { getWhatsAppLink, siteConfig } from '../config/siteConfig';
import './InnerPages.css';

/**
 * Reusable SEO-rich landing & wellness guide template driven strictly
 * by original, individually authored entries in src/data/richPages.js.
 */
export default function GuidePage({ pageKey }) {
  const page = guidePages[pageKey];
  if (!page) return null;

  return (
    <>
      <Seo
        title={page.title}
        description={page.description}
        path={page.path}
        serviceName={page.serviceSchema}
        faqs={page.faqs}
      />

      <PageHero
        eyebrow={page.eyebrow}
        title={page.h1}
        subtitle={page.subtitle}
        breadcrumbLabel={page.breadcrumbLabel}
        image={page.image}
        imageAlt={page.imageAlt}
      />

      <section className="section section-ivory">
        <div className="container detail-split">
          <Reveal className="detail-split__media">
            <img
              src={page.image}
              alt={page.imageAlt}
              loading="lazy"
              decoding="async"
              width="720"
              height="540"
            />
          </Reveal>

          <Reveal delay={80} className="detail-split__body">
            <span className="eyebrow">{page.introEyebrow}</span>
            <h2 className="detail-split__title">{page.introTitle}</h2>
            <div className="prose-stack">
              {page.introParagraphs.map((para) => (
                <p key={para.slice(0, 32)}>{para}</p>
              ))}
            </div>

            {page.highlights && (
              <ul className="detail-list">
                {page.highlights.map((point) => (
                  <li key={point}>
                    <Check size={17} strokeWidth={2} aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="detail-actions">
              <a
                href={getWhatsAppLink(page.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <MessageCircle size={16} strokeWidth={1.8} aria-hidden="true" />
                <span>Enquire on WhatsApp</span>
              </a>
              {page.secondaryCta && (
                <Link to={page.secondaryCta.to} className="btn btn-outline">
                  <span>{page.secondaryCta.label}</span>
                  <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
                </Link>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {page.cards && page.cards.length > 0 && (
        <section className="section section-beige">
          <div className="container">
            <Reveal className="section-header centered">
              {page.cardsEyebrow && <span className="eyebrow">{page.cardsEyebrow}</span>}
              <h2 className="section-title">{page.cardsTitle}</h2>
              {page.cardsSubtitle && <p className="section-subtitle">{page.cardsSubtitle}</p>}
            </Reveal>

            <div className="grid-3">
              {page.cards.map((card, idx) => (
                <Reveal key={card.title} delay={idx * 70} className="feature-card">
                  <div className="feature-card__icon" aria-hidden="true">
                    <Sparkles size={20} strokeWidth={1.55} />
                  </div>
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {page.relatedLinks && page.relatedLinks.length > 0 && (
        <section className="section section-ivory">
          <div className="container-narrow">
            <Reveal className="info-note">
              <strong>Visit &amp; Explore More:</strong> Find us at {siteConfig.fullAddress}. Related
              pages:{' '}
              {page.relatedLinks.map((lnk, idx) => (
                <React.Fragment key={lnk.to}>
                  <Link to={lnk.to} className="text-link">
                    {lnk.label}
                  </Link>
                  {idx < page.relatedLinks.length - 1 ? ' · ' : '.'}
                </React.Fragment>
              ))}
            </Reveal>
          </div>
        </section>
      )}

      {page.faqs && page.faqs.length > 0 && (
        <FaqSection
          eyebrow="Questions & Answers"
          title={`FAQs: ${page.breadcrumbLabel}`}
          items={page.faqs}
          surface="beige"
        />
      )}

      <CtaBand
        eyebrow="Arrange Your Visit"
        title="Speak directly with Aaranya Spa"
        description="Call or message us on WhatsApp for available timings, directions to Gandhi Path Rd in Vaishali Nagar, and current pricing details."
        whatsappMessage={page.whatsappMessage}
      />
    </>
  );
}
