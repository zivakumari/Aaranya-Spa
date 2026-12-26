import React, { useState } from 'react';
import { Mail, MessageCircle, CheckCircle2 } from 'lucide-react';
import { getMailtoLink, getWhatsAppLink, siteConfig } from '../config/siteConfig';
import './EnquiryForm.css';

const SERVICE_OPTIONS = [
  'Swedish Massage',
  'Deep Tissue Massage',
  'Aromatherapy',
  'Couple Spa',
  'Relaxation Massage',
  'Body Spa Treatments',
  'General Enquiry',
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function EnquiryForm({ defaultService = 'General Enquiry', compact = false }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    service: defaultService,
    preferredDate: '',
    message: '',
  });
  const [error, setError] = useState('');
  const [preparedMethod, setPreparedMethod] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const buildMessage = () => {
    const lines = [
      `Hello ${siteConfig.brandName},`,
      '',
      `I would like to enquire about your spa services and appointment availability:`,
      `• Name: ${form.name.trim()}`,
      `• Phone: ${form.phone.trim()}`,
    ];
    if (form.email.trim()) lines.push(`• Email: ${form.email.trim()}`);
    lines.push(`• Service: ${form.service}`);
    if (form.preferredDate) lines.push(`• Preferred Date: ${form.preferredDate}`);
    if (form.message.trim()) lines.push(`• Message: ${form.message.trim()}`);
    return lines.join('\n');
  };

  const validate = () => {
    if (!form.name.trim() || form.name.trim().length < 2) {
      setError('Please enter your name so we know how to address you.');
      return false;
    }
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 8) {
      setError('Please enter a valid phone or WhatsApp number.');
      return false;
    }
    if (form.email.trim() && !EMAIL_PATTERN.test(form.email.trim())) {
      setError('Please enter a valid email address or leave the email field blank.');
      return false;
    }
    return true;
  };

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const url = getWhatsAppLink(buildMessage());
    const opened = window.open(url, '_blank', 'noopener,noreferrer');
    if (!opened) {
      setError(
        `Your browser blocked the popup window. Please contact us directly on WhatsApp (${siteConfig.phoneDisplay}) or call us.`
      );
      return;
    }
    setPreparedMethod('WhatsApp');
  };

  const handleEmailSubmit = () => {
    if (!validate()) return;
    const subject = `Appointment Enquiry — ${form.service} (${form.name.trim()})`;
    window.location.href = getMailtoLink(subject, buildMessage());
    setPreparedMethod('Email');
  };

  return (
    <form
      className={`enquiry-form ${compact ? 'enquiry-form--compact' : ''}`}
      onSubmit={handleWhatsAppSubmit}
      noValidate
    >
      <div className="enquiry-form__grid">
        <div className="form-field">
          <label htmlFor={`name-${compact ? 'c' : 'f'}`}>Full Name *</label>
          <input
            id={`name-${compact ? 'c' : 'f'}`}
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor={`phone-${compact ? 'c' : 'f'}`}>Phone / WhatsApp *</label>
          <input
            id={`phone-${compact ? 'c' : 'f'}`}
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 ..."
            value={form.phone}
            onChange={handleChange}
            required
          />
        </div>

        {!compact && (
          <div className="form-field">
            <label htmlFor="email-f">Email (Optional)</label>
            <input
              id="email-f"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
            />
          </div>
        )}

        <div className="form-field">
          <label htmlFor={`service-${compact ? 'c' : 'f'}`}>Service of Interest</label>
          <select
            id={`service-${compact ? 'c' : 'f'}`}
            name="service"
            value={form.service}
            onChange={handleChange}
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        {!compact && (
          <div className="form-field form-field--full">
            <label htmlFor="date-f">Preferred Date (Optional)</label>
            <input
              id="date-f"
              name="preferredDate"
              type="date"
              value={form.preferredDate}
              onChange={handleChange}
            />
          </div>
        )}

        <div className="form-field form-field--full">
          <label htmlFor={`message-${compact ? 'c' : 'f'}`}>Notes or Questions</label>
          <textarea
            id={`message-${compact ? 'c' : 'f'}`}
            name="message"
            rows={compact ? 3 : 4}
            placeholder="Share your preferred timing or any comfort preferences..."
            value={form.message}
            onChange={handleChange}
          />
        </div>
      </div>

      {error && (
        <p className="enquiry-form__error" role="alert">
          {error}
        </p>
      )}

      {preparedMethod && !error && (
        <div className="enquiry-form__success" role="status">
          <CheckCircle2 size={18} strokeWidth={1.8} aria-hidden="true" />
          <span>
            Your enquiry has been prepared in {preparedMethod}. If the app did not open
            automatically, please contact us directly on{' '}
            <a href={siteConfig.phoneHref}>{siteConfig.phoneDisplay}</a> or{' '}
            <a href={siteConfig.emailHref}>{siteConfig.email}</a>.
          </span>
        </div>
      )}

      <div className="enquiry-form__actions">
        <button type="submit" className="btn btn-whatsapp">
          <MessageCircle size={17} strokeWidth={1.85} aria-hidden="true" />
          <span>Send via WhatsApp</span>
        </button>
        <button type="button" className="btn btn-outline" onClick={handleEmailSubmit}>
          <Mail size={17} strokeWidth={1.75} aria-hidden="true" />
          <span>Send via Email</span>
        </button>
      </div>

      <p className="enquiry-form__note">
        This form prepares your message directly in WhatsApp or your email app—no enquiry details
        are stored on this website.
      </p>
    </form>
  );
}
