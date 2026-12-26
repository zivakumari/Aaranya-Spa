import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Seo from '../components/Seo';

export default function NotFoundPage() {
  return (
    <>
      <Seo
        title="Page Not Found | Aaranya Spa – Vaishali Nagar, Jaipur"
        description="The page you requested could not be found. Return to Aaranya Spa in Vaishali Nagar, Jaipur."
        path="/404"
        noindex
      />
      <section className="section section-ivory" style={{ paddingBlock: '6rem' }}>
        <div className="container-narrow" style={{ textAlign: 'center' }}>
          <span className="eyebrow" style={{ justifyContent: 'center' }}>
            404 Notice
          </span>
          <h1 className="section-title">We Could Not Find That Page</h1>
          <p className="section-subtitle" style={{ margin: '0 auto 2rem' }}>
            The link may have moved or been mistyped. Return home to explore Aaranya Spa in Vaishali
            Nagar, Jaipur.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
            <Link to="/" className="btn btn-primary">
              <ArrowLeft size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
            <Link to="/services" className="btn btn-outline">
              <span>Explore Services</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
