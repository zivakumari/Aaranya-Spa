import React from 'react';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import { siteConfig } from '../config/siteConfig';
import './InnerPages.css';

export default function PrivacyPolicyPage() {
  return (
    <>
      <Seo
        title="Privacy Policy | Aaranya Spa – Vaishali Nagar, Jaipur"
        description="Read how Aaranya Spa in Vaishali Nagar, Jaipur handles direct WhatsApp and email enquiries responsibly, with no hidden tracking or stored accounts."
        path="/privacy-policy"
      />

      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        subtitle="How Aaranya Spa handles visitor enquiries and information on this website."
        breadcrumbLabel="Privacy Policy"
      />

      <section className="section section-ivory">
        <div className="container-narrow legal-content">
          <div className="legal-block">
            <h2>1. Overview</h2>
            <p>
              {siteConfig.brandName} (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;)
              respects your privacy. This Privacy Policy describes how information you choose to
              share when browsing our website or contacting us regarding spa services at our{' '}
              {siteConfig.neighborhood}, {siteConfig.city} location is handled.
            </p>
          </div>

          <div className="legal-block">
            <h2>2. Information You Share Directly</h2>
            <p>
              Our website does not create user accounts or collect payment details. When you use our
              booking enquiry form, the details you enter (such as your name, phone number, email
              address, preferred service, date, or message) are prepared directly inside your own
              WhatsApp or email application so you can send them to us voluntarily.
            </p>
            <p>
              Information entered into the enquiry form is not stored in a database by this website.
            </p>
          </div>

          <div className="legal-block">
            <h2>3. How We Use Enquiry Details</h2>
            <p>If you contact us via phone, WhatsApp, or email, we may use your details solely to:</p>
            <ul>
              <li>Respond to your questions about treatments, timings, and availability.</li>
              <li>Coordinate and confirm requested appointments.</li>
              <li>Follow up regarding feedback you choose to share after a visit.</li>
            </ul>
          </div>

          <div className="legal-block">
            <h2>4. Third-Party Links &amp; Embedded Services</h2>
            <p>
              Our site includes direct links to WhatsApp (a Meta service), external email or
              telephone apps on your device, Google Fonts for typography, and an embedded Google
              Maps frame showing our Vaishali Nagar location. When you interact with these third
              parties, they operate under their own privacy policies.
            </p>
          </div>

          <div className="legal-block">
            <h2>5. Cookies &amp; Analytics</h2>
            <p>
              This website does not set advertising cookies or run hidden tracking scripts. If
              privacy-respecting analytics or search console verification tools are added in the
              future, this policy will be updated accordingly.
            </p>
          </div>

          <div className="legal-block">
            <h2>6. Data Updates &amp; Contact</h2>
            <p>
              If you have questions about this policy or wish to update or remove contact details
              shared with us during an enquiry, please reach out directly:
            </p>
            <ul>
              <li>
                Email: <a href={siteConfig.emailHref}>{siteConfig.email}</a>
              </li>
              <li>
                Phone: <a href={siteConfig.phoneHref}>{siteConfig.phoneDisplay}</a>
              </li>
              <li>Address: {siteConfig.fullAddress}</li>
            </ul>
          </div>

          <div className="info-note">
            <strong>Last Updated:</strong> December 2026. This policy may be updated periodically
            to reflect website updates or business information changes.
          </div>
        </div>
      </section>
    </>
  );
}
