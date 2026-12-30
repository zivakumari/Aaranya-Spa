import React from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import { siteConfig } from '../config/siteConfig';
import './InnerPages.css';

export default function TermsPage() {
  return (
    <>
      <Seo
        title="Terms and Conditions | Aaranya Spa, Vaishali Nagar"
        description="Review the terms and conditions for Aaranya Spa website enquiries, wellness disclaimer, booking etiquette & pricing communication in Jaipur."
        path="/terms-and-conditions"
      />

      <PageHero
        eyebrow="Legal"
        title="Terms and Conditions"
        subtitle="Simple, transparent guidelines for using the Aaranya Spa website and sending booking enquiries in Vaishali Nagar, Jaipur."
        breadcrumbLabel="Terms and Conditions"
      />

      <section className="section section-ivory">
        <div className="container-narrow legal-content">
          <div className="legal-block">
            <h2>1. About These Terms</h2>
            <p>
              By browsing {siteConfig.siteUrl}/ or submitting an enquiry to {siteConfig.brandName},
              you agree to the straightforward terms below. Our spa is located at{' '}
              {siteConfig.fullAddress}.
            </p>
          </div>

          <div className="legal-block">
            <h2>2. Appointment Enquiries &amp; Confirmation</h2>
            <p>
              Submitting details through our website form, WhatsApp, phone, or email constitutes an
              enquiry—not an automatically confirmed reservation. Appointments are confirmed only
              after direct communication regarding availability and preferred timings.
            </p>
          </div>

          <div className="legal-block">
            <h2>3. Pricing &amp; Service Availability</h2>
            <p>
              Current session durations, availability of specific treatments, and pricing are shared
              directly prior to booking confirmation so guests receive accurate, up-to-date
              information.
            </p>
          </div>

          <div className="legal-block">
            <h2>4. Wellness Disclaimer</h2>
            <p>
              All spa and massage experiences at {siteConfig.brandName} are offered strictly as
              relaxation and personal wellness services. They are not intended to diagnose, treat,
              cure, or prevent any medical condition or substitute professional medical advice.
            </p>
          </div>

          <div className="legal-block">
            <h2>5. Respectful Conduct &amp; Comfort</h2>
            <p>
              We maintain a calm, respectful environment for every guest and team member. Any
              inappropriate behaviour will result in immediate refusal of service. Please review our{' '}
              <Link to="/spa-etiquette-guide">Spa Etiquette Guide</Link> before visiting.
            </p>
          </div>

          <div className="legal-block">
            <h2>6. Privacy &amp; Contact</h2>
            <p>
              Please read our <Link to="/privacy-policy">Privacy Policy</Link> for how enquiry
              messages are handled. For any questions, reach us directly:
            </p>
            <ul>
              <li>
                Phone / WhatsApp: <a href={siteConfig.phoneHref}>{siteConfig.phoneDisplay}</a>
              </li>
              <li>
                Email: <a href={siteConfig.emailHref}>{siteConfig.email}</a>
              </li>
              <li>Address: {siteConfig.fullAddress}</li>
            </ul>
          </div>

          <div className="info-note">
            <strong>Last Updated:</strong> December 2026. These terms may be updated periodically
            as website pages or business policies evolve.
          </div>
        </div>
      </section>
    </>
  );
}
