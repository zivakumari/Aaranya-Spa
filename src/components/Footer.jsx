import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { siteConfig, getWhatsAppLink } from '../config/siteConfig';
import './Footer.css';

const guideLinks = [
  { label: 'Spa in Vaishali Nagar', to: '/spa-in-vaishali-nagar-jaipur' },
  { label: 'Wellness Spa Jaipur', to: '/best-spa-in-jaipur' },
  { label: 'Relaxation Massage', to: '/relaxation-massage-jaipur' },
  { label: 'Back Massage', to: '/back-massage-jaipur' },
  { label: 'Head & Shoulder', to: '/head-and-shoulder-massage-jaipur' },
  { label: 'Stress Relief', to: '/stress-relief-massage-jaipur' },
  { label: 'Thai Massage Guide', to: '/thai-massage-jaipur' },
  { label: 'Foot Reflexology Guide', to: '/foot-reflexology-jaipur' },
  { label: 'Spa Packages', to: '/spa-packages-jaipur' },
  { label: 'Spa Pricing Guide', to: '/spa-price-jaipur' },
  { label: 'Spa Etiquette', to: '/spa-etiquette-guide' },
  { label: 'Massage Benefits', to: '/benefits-of-massage-therapy' },
  { label: 'How to Choose a Spa', to: '/how-to-choose-a-spa' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <Link to="/" aria-label="Aaranya Spa Home" className="site-footer__logo-link">
              <BrandLogo variant="light" layout="stacked" size="lg" showTagline />
            </Link>
            <p className="site-footer__desc">
              A calm, nature-inspired wellness spa in Vaishali Nagar, Jaipur thoughtfully created for
              unhurried rest, restorative body therapies, and quiet renewal.
            </p>
          </div>

          <div className="site-footer__col">
            <h2 className="site-footer__heading">Explore</h2>
            <ul className="site-footer__links">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/about-us">About Us</Link>
              </li>
              <li>
                <Link to="/services">Our Services</Link>
              </li>
              <li>
                <Link to="/gallery">Gallery</Link>
              </li>
              <li>
                <Link to="/blog">Wellness Blog</Link>
              </li>
              <li>
                <Link to="/customer-reviews">Customer Reviews</Link>
              </li>
              <li>
                <Link to="/faq">FAQs</Link>
              </li>
              <li>
                <Link to="/book-appointment">Book Appointment</Link>
              </li>
              <li>
                <Link to="/contact-us">Contact Us</Link>
              </li>
            </ul>
          </div>

          <div className="site-footer__col">
            <h2 className="site-footer__heading">Spa Experiences</h2>
            <ul className="site-footer__links">
              <li>
                <Link to="/massage-therapy">Massage Therapy</Link>
              </li>
              <li>
                <Link to="/swedish-massage-jaipur">Swedish Massage</Link>
              </li>
              <li>
                <Link to="/deep-tissue-massage-jaipur">Deep Tissue Massage</Link>
              </li>
              <li>
                <Link to="/couple-spa">Couple Spa</Link>
              </li>
              <li>
                <Link to="/body-massage">Body Massage</Link>
              </li>
              <li>
                <Link to="/aromatherapy">Aromatherapy</Link>
              </li>
              <li>
                <Link to="/spa-packages-jaipur">Spa Packages</Link>
              </li>
              <li>
                <Link to="/spa-price-jaipur">Pricing Guide</Link>
              </li>
            </ul>
          </div>

          <div className="site-footer__col">
            <h2 className="site-footer__heading">Contact</h2>
            <ul className="site-footer__contact">
              <li>
                <Phone size={16} strokeWidth={1.6} aria-hidden="true" />
                <a href={siteConfig.phoneHref}>{siteConfig.phoneDisplay}</a>
              </li>
              <li>
                <MessageCircle size={16} strokeWidth={1.6} aria-hidden="true" />
                <a
                  href={getWhatsAppLink(siteConfig.defaultWhatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp Chat
                </a>
              </li>
              <li>
                <Mail size={16} strokeWidth={1.6} aria-hidden="true" />
                <a href={siteConfig.emailHref}>{siteConfig.email}</a>
              </li>
              <li>
                <MapPin size={16} strokeWidth={1.6} aria-hidden="true" />
                <a
                  href={siteConfig.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {siteConfig.fullAddress}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <nav className="site-footer__guides" aria-label="Spa guides and local pages">
          <span className="site-footer__guides-label">Guides:</span>
          {guideLinks.map((item) => (
            <Link key={item.to} to={item.to} className="site-footer__guide-link">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="site-footer__bottom">
          <p>
            &copy; {year} {siteConfig.brandName}. All rights reserved.
          </p>
          <p className="site-footer__note">
            <Link to="/privacy-policy">Privacy Policy</Link>
            {' · '}
            <Link to="/terms-and-conditions">Terms &amp; Conditions</Link>
            {' · '}
            Vaishali Nagar, Jaipur
          </p>
        </div>
      </div>
    </footer>
  );
}
