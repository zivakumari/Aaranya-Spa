import React from 'react';
import { MessageCircle } from 'lucide-react';
import { getWhatsAppLink, siteConfig } from '../config/siteConfig';
import './WhatsAppButton.css';

export default function WhatsAppButton() {
  return (
    <a
      href={getWhatsAppLink(siteConfig.defaultWhatsappMessage)}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Chat with Aaranya Spa on WhatsApp"
    >
      <MessageCircle size={22} strokeWidth={1.9} aria-hidden="true" />
      <span className="whatsapp-float__label">WhatsApp</span>
    </a>
  );
}
