import React from 'react';
import { Check, MessageCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import CtaBand from '../components/CtaBand';
import { brandImages } from '../data/services';
import { getWhatsAppLink } from '../config/siteConfig';
import './InnerPages.css';

export default function BodyMassagePage() {
  return (
    <>
      <Seo
        title="Body Massage in Vaishali Nagar, Jaipur | Aaranya Spa"
        description="Explore calming full-body massage in Vaishali Nagar, Jaipur and natural body spa treatments at Aaranya Spa. Thoughtful, restorative care tailored to your comfort."
        path="/body-massage"
        serviceName="Body Massage and Body Spa Treatments"
      />

      <PageHero
        eyebrow="Full-Body Care"
        title="Body Massage &amp; Spa Treatments"
        subtitle="Nature-inspired body care rituals and calming full-body massages in Vaishali Nagar, Jaipur crafted to ease tiredness and refresh the senses."
        breadcrumbLabel="Body Massage"
        image={brandImages.bodySpa}
        imageAlt="Natural body spa bowls containing botanical scrub, sea salt, and folded towels at Aaranya Spa Vaishali Nagar, Jaipur"
      />

      <section className="section section-ivory">
        <div className="container detail-split">
          <Reveal className="detail-split__media">
            <img
              src={brandImages.bodySpa}
              alt="Ceramic bowls of botanical scrub, natural loofah, and warm ivory towels for body spa treatments"
              loading="lazy"
              decoding="async"
              width="720"
              height="540"
            />
          </Reveal>

          <Reveal delay={80} className="detail-split__body">
            <span className="eyebrow">Body Spa Rituals</span>
            <h2 className="detail-split__title">Gentle Renewal from Head to Toe</h2>
            <div className="prose-stack">
              <p>
                Our body spa treatments focus on simple, grounded care—gentle exfoliation textures,
                warm towels, and comforting botanical oils that leave tired skin feeling fresh and
                rested.
              </p>
              <p>
                Paired with a calming body massage in Jaipur, these sessions help release the
                heaviness built up through long commutes, screen hours, and busy weekly routines.
              </p>
            </div>
            <ul className="detail-list">
              <li>
                <Check size={17} strokeWidth={2} aria-hidden="true" />
                <span>Gentle, skin-conscious textures inspired by natural ingredients</span>
              </li>
              <li>
                <Check size={17} strokeWidth={2} aria-hidden="true" />
                <span>Comfort and pressure levels tailored before we begin</span>
              </li>
              <li>
                <Check size={17} strokeWidth={2} aria-hidden="true" />
                <span>Treatment options and pricing confirmed directly on enquiry</span>
              </li>
            </ul>
            <div className="detail-actions">
              <a
                href={getWhatsAppLink(
                  'Hello Aaranya Spa, I would like to enquire about Body Massage and Body Spa Treatments in Jaipur.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <MessageCircle size={16} strokeWidth={1.8} aria-hidden="true" />
                <span>Enquire Now</span>
              </a>
              <Link to="/massage-therapy" className="btn btn-outline">
                <span>View Massage Therapies</span>
                <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section-beige">
        <div className="container detail-split detail-split--reverse">
          <Reveal className="detail-split__media">
            <img
              src={brandImages.deepTissue}
              alt="Dark basalt stones and warm linen herbal compress poultices on a sandstone spa tray"
              loading="lazy"
              decoding="async"
              width="720"
              height="540"
            />
          </Reveal>

          <Reveal delay={80} className="detail-split__body">
            <span className="eyebrow">Thoughtful Pace</span>
            <h2 className="detail-split__title">Choosing Your Ideal Body Massage</h2>
            <div className="prose-stack">
              <p>
                Not every day calls for the same touch. Some guests arrive wanting the light,
                flowing stillness of a Swedish or relaxation massage, while others prefer the slow,
                steady focus of deeper shoulder and back work.
              </p>
              <p>
                Share what feels most helpful when you reach out—we will happily discuss session
                options before your visit so everything feels effortless when you arrive.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Body Spa Enquiries"
        title="Ready to book your body massage in Jaipur?"
        description="Get in touch directly for current timings, treatment details, and personalised session recommendations."
        whatsappMessage="Hello Aaranya Spa, I would like details about full-body massage options in Jaipur."
      />
    </>
  );
}
