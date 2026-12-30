import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import CtaBand from '../components/CtaBand';
import { blogPosts } from '../data/blogPosts';
import './Blog.css';
import './InnerPages.css';

export default function BlogPage() {
  return (
    <>
      <Seo
        title="Wellness Blog & Spa Guides | Aaranya Spa Jaipur"
        description="Read calm, practical wellness articles from Aaranya Spa in Vaishali Nagar, Jaipur—massage guides, first-time spa tips, and evening relaxation habits."
        path="/blog"
      />

      <PageHero
        eyebrow="Journal & Guides"
        title="Aaranya Spa Wellness Blog"
        subtitle="Original, unhurried guides about massage therapy, first-time spa visits, relaxation habits, and calm wellness living in Jaipur."
        breadcrumbLabel="Wellness Blog"
      />

      <section className="section section-ivory">
        <div className="container">
          <div className="blog-grid">
            {blogPosts.map((post, idx) => (
              <Reveal key={post.slug} delay={idx * 70}>
                <article className="blog-card">
                  <Link to={post.path} className="blog-card__media">
                    <img
                      src={post.image}
                      alt={post.imageAlt}
                      loading="lazy"
                      decoding="async"
                      width="720"
                      height="450"
                    />
                  </Link>
                  <div className="blog-card__body">
                    <div className="blog-card__meta">
                      <span>{post.category}</span>
                      <span>·</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h2 className="blog-card__title">
                      <Link to={post.path}>{post.h1}</Link>
                    </h2>
                    <p className="blog-card__excerpt">{post.excerpt}</p>
                    <div className="blog-card__footer">
                      <span>{post.dateDisplay}</span>
                      <Link to={post.path} className="text-link">
                        <span>Read Article</span>
                        <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="services-note-wrap" style={{ marginTop: '2.5rem' }}>
            <div className="info-note">
              <strong>More Helpful Guides:</strong> Explore our{' '}
              <Link to="/spa-etiquette-guide" className="text-link">
                Spa Etiquette Guide
              </Link>
              ,{' '}
              <Link to="/benefits-of-massage-therapy" className="text-link">
                Benefits of Massage Therapy
              </Link>
              , and{' '}
              <Link to="/how-to-choose-a-spa" className="text-link">
                How to Choose a Spa in Jaipur
              </Link>
              .
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Visit Aaranya Spa"
        title="Ready to turn reading into a quiet pause?"
        description="Contact Aaranya Spa in Nemi Nagar, Vaishali Nagar, Jaipur to enquire about available sessions."
      />
    </>
  );
}
