import React from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import TestimonialsSection from '../components/TestimonialsSection';
import Reveal from '../components/Reveal';
import CtaBand from '../components/CtaBand';
import './InnerPages.css';

export default function ReviewsPage() {
  return (
    <>
      <Seo
        title="Customer Reviews | Aaranya Spa – Vaishali Nagar, Jaipur"
        description="Read honest guest reflections for Aaranya Spa in Vaishali Nagar, Jaipur. We publish only genuine customer feedback—never fabricated reviews or ratings."
        path="/customer-reviews"
      />

      <PageHero
        eyebrow="Honest Feedback"
        title="Customer Reviews"
        subtitle="We believe trust begins with authenticity. Genuine guest feedback shared after visiting Aaranya Spa in Vaishali Nagar, Jaipur appears here."
        breadcrumbLabel="Customer Reviews"
      />

      <TestimonialsSection />

      <section className="section section-ivory">
        <div className="container-narrow">
          <Reveal className="info-note">
            <strong>Our Review Commitment:</strong> Aaranya Spa never posts fake reviews, paid
            testimonials, or fabricated star ratings. Planning your first visit? Explore our{' '}
            <Link to="/gallery" className="text-link">
              spa gallery
            </Link>
            ,{' '}
            <Link to="/services" className="text-link">
              services
            </Link>
            , or{' '}
            <Link to="/how-to-choose-a-spa" className="text-link">
              guide to choosing a spa in Jaipur
            </Link>
            .
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Visit Us"
        title="Experience Aaranya Spa for yourself"
        description="Reach out on WhatsApp or phone to check upcoming appointment availability at Gandhi Path Rd, Vaishali Nagar."
      />
    </>
  );
}
