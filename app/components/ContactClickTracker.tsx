"use client";

import { track } from '@vercel/analytics';
import { useEffect } from 'react';

// Most enquiries arrive by email, which Google Ads and Analytics can't see.
// Counting clicks on mailto:/WhatsApp/phone links gives the January Ads test a
// lead signal. Only the method and the page path are sent: never the address,
// subject or anything the visitor typed.
function contactMethod(href: string): 'email' | 'whatsapp' | 'phone' | null {
  if (href.startsWith('mailto:')) return 'email';
  if (href.startsWith('tel:')) return 'phone';
  if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) return 'whatsapp';
  return null;
}

export default function ContactClickTracker() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest?.('a[href]');
      if (!link) return;
      const method = contactMethod(link.getAttribute('href') ?? '');
      if (!method) return;
      const page_path = window.location.pathname;
      track('contact_click', { method, page_path });
      // GA4's recommended lead event; marked as a key event in GA4 and
      // imported into Google Ads as a conversion.
      window.gtag?.('event', 'generate_lead', { method, page_path });
    }
    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, []);

  return null;
}
