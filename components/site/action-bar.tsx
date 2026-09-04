'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight, Phone } from 'lucide-react';
import { siteConfig } from '@/content/site-content';

/**
 * Pe telefon, singurul drum către contact era derularea până jos, la formular.
 * Bara apare după ce hero-ul a trecut și se retrage la secțiunea de programare,
 * unde acțiunile ei ar dubla ceea ce este deja pe ecran.
 */
export function ActionBar() {
  const [pastHero, setPastHero] = useState(false);
  const [atBooking, setAtBooking] = useState(false);

  useEffect(() => {
    const hero = document.getElementById('acasa');
    const booking = document.getElementById('programare');
    if (!hero || !booking) return;

    const heroObserver = new IntersectionObserver(
      ([entry]) => setPastHero(!entry.isIntersecting),
      { threshold: 0 },
    );
    const bookingObserver = new IntersectionObserver(
      // După ce programarea a intrat în cadru, bara nu mai are ce adăuga — nici
      // mai jos, peste footer, unde ar acoperi datele de contact.
      ([entry]) => setAtBooking(entry.isIntersecting || entry.boundingClientRect.top < 0),
      { threshold: 0 },
    );

    heroObserver.observe(hero);
    bookingObserver.observe(booking);

    return () => {
      heroObserver.disconnect();
      bookingObserver.disconnect();
    };
  }, []);

  const visible = pastHero && !atBooking;

  return (
    <div className={`action-bar${visible ? ' is-visible' : ''}`}>
      <a href={`tel:${siteConfig.phoneHref}`} className="action-bar-call">
        <Phone size={15} strokeWidth={1.7} aria-hidden="true" />
        Sună acum
      </a>
      <a href="#programare" className="action-bar-book">
        Programare
        <ArrowUpRight size={15} strokeWidth={1.7} aria-hidden="true" />
      </a>
    </div>
  );
}
