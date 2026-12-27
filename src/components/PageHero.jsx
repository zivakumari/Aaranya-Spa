import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import './PageHero.css';

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumbLabel,
  parentBreadcrumb,
  image,
  imageAlt,
}) {
  return (
    <section className={`page-hero ${image ? 'page-hero--with-image' : ''}`}>
      <div className="container page-hero__inner">
        <div className="page-hero__content">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} strokeWidth={1.6} aria-hidden="true" />
            {parentBreadcrumb && (
              <>
                <Link to={parentBreadcrumb.to}>{parentBreadcrumb.label}</Link>
                <ChevronRight size={14} strokeWidth={1.6} aria-hidden="true" />
              </>
            )}
            <span aria-current="page">{breadcrumbLabel || title}</span>
          </nav>

          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h1 className="page-hero__title">{title}</h1>
          {subtitle && <p className="page-hero__subtitle">{subtitle}</p>}
        </div>

        {image && (
          <div className="page-hero__media">
            <div className="arch-frame arch-frame-outline page-hero__arch">
              <img
                src={image}
                alt={imageAlt}
                width="720"
                height="540"
                fetchPriority="high"
                decoding="async"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
