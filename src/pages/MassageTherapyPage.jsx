import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import CtaBand from '../components/CtaBand';
import { brandImages, services } from '../data/services';
import { getWhatsAppLink } from '../config/siteConfig';
import './InnerPages.css';

const massageIds = [
  { id: 'swedish-massage', anchor: 'swedish', reverse: false, detailLink: '/swedish-massage-jaipur', detailLabel: 'Swedish Massage Guide' },
  { id: 'deep-tissue-massage', anchor: 'deep-tissue', reverse: true, detailLink: '/deep-tissue-massage-jaipur', detailLabel: 'Deep Tissue Guide' },
  { id: 'relaxation-massage', anchor: 'relaxation', reverse: false, detailLink: '/body-massage', detailLabel: 'Full Body Massage' },
];

export default function MassageTherapyPage() {
  const massageList = massageIds
    .map((entry) => ({
      ...entry,
      service: services.find((s) => s.id === entry.id),
    }))
    .filter((entry) => Boolean(entry.service));

  return (
    <>
      <Seo
        title="Massage Spa in Vaishali Nagar, Jaipur | Aaranya Spa"
        description="Unwind with soothing massage therapy in Vaishali Nagar, Jaipur. Choose Swedish, deep tissue, or relaxation massage at Aaranya Spa near Gandhi Path Rd."
        path="/massage-therapy"
        serviceName="Massage Therapy"
      />

      <PageHero
        eyebrow="Massage Spa in Jaipur"
        title="Massage Therapy"
        subtitle="Thoughtful, unhurried bodywork in Vaishali Nagar, Jaipur crafted to ease tension, quiet the mind, and help you feel at home in your body again."
        breadcrumbLabel="Massage Therapy"
        image={brandImages.swedish}
        imageAlt="Massage room linens, golden botanical oil bottle, and eucalyptus leaves at Aaranya Spa Vaishali Nagar, Jaipur"
      />

      {massageList.map(({ anchor, reverse, detailLink, detailLabel, service }, idx) => (
        <section
          key={service.id}
          id={anchor}
          className={`section ${idx % 2 === 0 ? 'section-ivory' : 'section-beige'}`}
        >
          <div className={`container detail-split ${reverse ? 'detail-split--reverse' : ''}`}>
            <Reveal className="detail-split__media">
              <img
                src={service.image}
                alt={service.imageAlt}
                loading="lazy"
                decoding="async"
                width="720"
                height="540"
              />
            </Reveal>

            <Reveal delay={80} className="detail-split__body">
              <span className="eyebrow">{service.categoryLabel}</span>
              <h2 className="detail-split__title">{service.title}</h2>
              <p className="section-subtitle">{service.shortDescription}</p>
              <ul className="detail-list">
                {service.highlights.map((point) => (
                  <li key={point}>
                    <Check size={17} strokeWidth={2} aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="detail-actions">
                <a
                  href={getWhatsAppLink(
                    `Hello Aaranya Spa, I would like to enquire about ${service.title} in Jaipur.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <MessageCircle size={16} strokeWidth={1.8} aria-hidden="true" />
                  <span>Enquire for {service.title}</span>
                </a>
                {detailLink && (
                  <Link to={detailLink} className="btn btn-outline">
                    <span>{detailLabel}</span>
                    <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                )}
              </div>
            </Reveal>
          </div>
        </section>
      ))}

      <CtaBand
        eyebrow="Massage Enquiries"
        title="Arrange your massage session in Jaipur"
        description="Contact us directly to confirm available times, comfort preferences, and pricing details."
        whatsappMessage="Hello Aaranya Spa, I would like to enquire about massage therapy options in Jaipur."
      />
    </>
  );
}
