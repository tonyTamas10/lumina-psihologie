'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react';
import { navigationItems, siteConfig } from '@/content/site-content';

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        window.requestAnimationFrame(() => menuButtonRef.current?.focus());
      }
    };

    // Un tap în afara meniului îl închide — altfel panoul rămâne peste conținut
    // până când găsești exact butonul de închidere.
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!(event.target as Element | null)?.closest('.site-header')) setMenuOpen(false);
    };

    window.addEventListener('keydown', closeOnEscape);
    document.addEventListener('pointerdown', closeOnOutsideClick);
    return () => {
      window.removeEventListener('keydown', closeOnEscape);
      document.removeEventListener('pointerdown', closeOnOutsideClick);
    };
  }, [menuOpen]);

  return (
    <header className={`site-header fixed inset-x-0 top-0${menuOpen ? ' is-menu-open' : ''}`}>
      <div className="site-header-shell mx-3 mt-3 flex max-w-[1392px] items-center justify-between px-3 py-2.5 sm:mx-5 sm:px-4 lg:mx-auto lg:px-5">
        <a href="#acasa" className="group flex min-h-11 items-center gap-3" aria-label={`${siteConfig.name} Psihologie — Acasă`} onClick={() => setMenuOpen(false)}>
          <span className="logo-mark grid size-10 place-items-center rounded-full border border-white/25 bg-white/10 text-sm text-white backdrop-blur-md transition group-hover:bg-white/20">L</span>
          <span className="logo-type text-[13px] font-medium uppercase tracking-[0.2em] text-white">{siteConfig.name}</span>
        </a>

        <nav className="hidden items-center gap-6 lg:flex xl:gap-8" aria-label="Navigație principală">
          {navigationItems.map((item) => <a key={item.href} href={item.href} data-nav-link className="nav-link">{item.label}</a>)}
        </nav>

        <a href="#programare" data-nav-link className="header-cta ml-auto mr-2 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#f3eee5] px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#173c35] transition hover:bg-white sm:px-5 lg:ml-0 lg:mr-0 lg:text-[12px]">
          <span className="hidden sm:inline">Programează o discuție</span><span className="sm:hidden">Programare</span>
          <ArrowUpRight size={15} strokeWidth={1.7} aria-hidden="true" />
        </a>

        <button
          type="button"
          ref={menuButtonRef}
          className="mobile-menu-button grid size-11 place-items-center rounded-full border border-white/25 text-white lg:hidden"
          aria-expanded={menuOpen}
          aria-controls="navigatie-mobila"
          aria-label={menuOpen ? 'Închide meniul' : 'Deschide meniul'}
          onClick={() => setMenuOpen((current) => !current)}
        >
          {menuOpen ? <X size={19} strokeWidth={1.6} /> : <Menu size={19} strokeWidth={1.6} />}
        </button>
      </div>

      <div id="navigatie-mobila" className="mobile-menu-panel mx-3 sm:mx-5 lg:hidden" hidden={!menuOpen}>
        <nav aria-label="Navigație mobilă">
          {navigationItems.map((item, index) => (
            <a key={item.href} href={item.href} data-nav-link onClick={() => setMenuOpen(false)}>
              <span>{String(index + 1).padStart(2, '0')}</span>{item.label}
            </a>
          ))}
        </nav>
        <p>Un parcurs clar, în ritmul tău.</p>
        <a href={`tel:${siteConfig.phoneHref}`} className="mobile-menu-call" onClick={() => setMenuOpen(false)}>
          <Phone size={15} strokeWidth={1.7} aria-hidden="true" />
          {siteConfig.phone}
        </a>
      </div>
    </header>
  );
}
