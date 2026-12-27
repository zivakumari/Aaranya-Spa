import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import FaqSection from '../components/FaqSection';
import CtaBand from '../components/CtaBand';
import { bookingFaqs, generalFaqs } from '../data/faqs';
import './InnerPages.css';

const allFaqSchemaItems = [...generalFaqs, ...bookingFaqs];

export default function FaqPage() {
  return (
    <>
      <Seo
        title="Frequently Asked Questions | Aaranya Spa, Vaishali Nagar"
        description="Find answers about Aaranya Spa in Vaishali Nagar, Jaipur—booking steps, Gandhi Path Rd directions, couple spa visits, session prep, and services."
        path="/faq"
        faqs={allFaqSchemaItems}
      />

      <PageHero
        eyebrow="Helpful Answers"
        title="Frequently Asked Questions"
        subtitle="Everything you may want to know before visiting Aaranya Spa in Nemi Nagar, Vaishali Nagar, Jaipur—from directions and bookings to treatment comfort."
        breadcrumbLabel="FAQs"
      />

      <FaqSection
        id="general-faqs"
        eyebrow="About Aaranya Spa"
        title="Location, Services &amp; Visits"
        items={generalFaqs}
        surface="ivory"
      />

      <FaqSection
        id="booking-faqs"
        eyebrow="Before You Arrive"
        title="Directions, Booking &amp; Comfort"
        items={bookingFaqs}
        surface="beige"
      />

      <section className="section section-ivory">
        <div className="container-narrow">
          <Reveal className="info-note">
            <strong>Explore Treatments in Detail:</strong> Learn more about{' '}
            <Link to="/swedish-massage-jaipur" className="text-link">
              Swedish massage
            </Link>
            ,{' '}
            <Link to="/deep-tissue-massage-jaipur" className="text-link">
              deep tissue massage
            </Link>
            ,{' '}
            <Link to="/couple-spa" className="text-link">
              couple spa in Jaipur
            </Link>
            ,{' '}
            <Link to="/body-massage" className="text-link">
              full body massage
            </Link>
            , and{' '}
            <Link to="/aromatherapy" className="text-link">
              aromatherapy
            </Link>
            . Still have a question?{' '}
            <Link to="/contact-us" className="text-link">
              <span>Contact our team</span>
              <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Direct Help"
        title="Have another question before visiting?"
        description="Message us on WhatsApp or call directly—we are glad to guide you calmly before you schedule."
      />
    </>
  );
}
