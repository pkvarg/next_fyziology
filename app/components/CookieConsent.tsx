'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookieConsent');
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookieConsent', 'accepted');
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('cookieConsent', 'declined');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div id="cookieConsent" className="cookie-consent">
      <div className="cookie-consent-content">
        <p className="cookie-consent-text">
          Táto stránka používa anonymné analytické nástroje na zlepšenie používateľského zážitku. Nepoužívame funkčné ani marketingové cookies.
          <Link href="/cookies" className="cookie-consent-link">
            Viac informácií
          </Link>
        </p>
        <div className="cookie-consent-buttons">
          <button
            id="declineCookies"
            className="cookie-consent-decline"
            onClick={handleDecline}
          >
            Nesúhlasím
          </button>
          <button
            id="acceptCookies"
            className="cookie-consent-accept"
            onClick={handleAccept}
          >
            Súhlasím
          </button>
        </div>
      </div>
    </div>
  );
}
