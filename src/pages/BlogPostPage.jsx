import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import CtaBand from '../components/CtaBand';
import { blogPosts } from '../data/blogPosts';
import './Blog.css';
import './InnerPages.css';

export default function BlogPostPage({ slug }) {
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return null;

  return (
    <>
      <Seo
        title={post.title}
        description={post.description}
        path={post.path}
        ogType="article"
        article={{
          headline: post.h1,
          description: post.description,
          datePublished: post.datePublished,
          dateModified: post.dateModified || post.datePublished,
          image: post.image,
        }}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Wellness Blog', path: '/blog' },
          { name: post.category, path: post.path },
        ]}
      />

      <PageHero
        eyebrow={post.category}
        title={post.h1}
        subtitle={post.excerpt}
        breadcrumbLabel={post.category}
        parentBreadcrumb={{ label: 'Wellness Blog', to: '/blog' }}
      />

      <section className="section section-ivory">
        <article className="container-narrow article-wrap">
          <div className="article-meta">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
              <Calendar size={15} strokeWidth={1.7} aria-hidden="true" />
              {post.dateDisplay}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
              <Clock size={15} strokeWidth={1.7} aria-hidden="true" />
              {post.readTime}
            </span>
            <span>By Aaranya Spa, Vaishali Nagar, Jaipur</span>
          </div>

          <Reveal className="article-cover">
            <img
              src={post.image}
              alt={post.imageAlt}
              width="1200"
              height="675"
              decoding="async"
            />
          </Reveal>

          {post.sections.map((section) => (
            <Reveal key={section.heading} className="article-section">
              <h2>{section.heading}</h2>
              {section.paragraphs.map((text) => (
                <p key={text.slice(0, 32)}>{text}</p>
              ))}
            </Reveal>
          ))}

          {post.relatedLinks && (
            <Reveal className="info-note">
              <strong>Related Reading:</strong>{' '}
              {post.relatedLinks.map((lnk, idx) => (
                <React.Fragment key={lnk.to}>
                  <Link to={lnk.to} className="text-link">
                    {lnk.label}
                  </Link>
                  {idx < post.relatedLinks.length - 1 ? ' · ' : '.'}
                </React.Fragment>
              ))}
            </Reveal>
          )}

          <div>
            <Link to="/blog" className="btn btn-outline">
              <ArrowLeft size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>Back to All Articles</span>
            </Link>
          </div>
        </article>
      </section>

      <CtaBand
        eyebrow="Arrange a Visit"
        title="Experience calm hospitality in Vaishali Nagar"
        description="Speak directly with Aaranya Spa on WhatsApp or phone for appointment timings and guidance."
      />
    </>
  );
}
