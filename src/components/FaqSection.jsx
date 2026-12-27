import React from 'react';
import { Plus } from 'lucide-react';
import Reveal from './Reveal';
import './FaqSection.css';

/**
 * Accessible native-disclosure FAQ list styled to match Aaranya Spa's
 * calm ivory, forest green, and hairline antique-gold palette.
 */
export default function FaqSection({
  eyebrow = 'Frequently Asked Questions',
  title = 'Common Questions',
  subtitle,
  items = [],
  surface = 'ivory',
  id = 'faq',
}) {
  if (!items.length) return null;

  return (
    <section className={`section section-${surface} faq-section`} id={id}>
      <div className="container-narrow">
        <Reveal className="section-header centered">
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h2 className="section-title">{title}</h2>
          {subtitle && <p className="section-subtitle">{subtitle}</p>}
        </Reveal>

        <Reveal className="faq-list">
          {items.map((item) => (
            <details key={item.question} className="faq-item">
              <summary className="faq-item__question">
                <span>{item.question}</span>
                <Plus size={18} strokeWidth={1.65} className="faq-item__icon" aria-hidden="true" />
              </summary>
              <div className="faq-item__answer">
                <p>{item.answer}</p>
              </div>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
