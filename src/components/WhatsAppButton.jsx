import React from 'react';
import { MessageCircle } from 'lucide-react';
import { getWhatsAppLink } from '../config/siteConfig';
import './WhatsAppButton.css';

export default function WhatsAppButton() {
  return (
    <a
      href={getWhatsAppLink(
        'Hello Aaranya Spa, I would like to enquire about spa services and availability in Jaipur.'
      )}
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
