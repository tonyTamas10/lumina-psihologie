'use client';

import { useEffect } from 'react';

export function ScrollMotion() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('motion-ready');
    const header = document.querySelector<HTMLElement>('.site-header');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const parallaxElements = reducedMotion ? [] : Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'));
    const navigationLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-nav-link]'));
    const navigationTargets = navigationLinks
      .map((link) => ({ link, section: document.querySelector<HTMLElement>(link.hash) }))
      .filter((item): item is { link: HTMLAnchorElement; section: HTMLElement } => item.section !== null);

    if (window.location.hash) {
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }

    const onInternalNavigation = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!target?.hash) return;
      const section = document.getElementById(decodeURIComponent(target.hash.slice(1)));
      if (!section) return;

      event.preventDefault();
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
      section.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    };
    document.addEventListener('click', onInternalNavigation);

    const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-visible', 'true');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );

    elements.forEach((element, index) => {
      element.style.setProperty('--reveal-order', element.dataset.delay ?? String(index % 3));
      if (reducedMotion) element.setAttribute('data-visible', 'true');
      else observer.observe(element);
    });

    const updateActiveNavigation = () => {
      let activeSection: HTMLElement | null = null;
      const activationLine = window.innerHeight * 0.38;

      navigationTargets.forEach(({ section }) => {
        if (section.getBoundingClientRect().top <= activationLine) activeSection = section;
      });

      navigationTargets.forEach(({ link, section }) => {
        const isActive = section === activeSection;
        link.classList.toggle('is-active', isActive);
        if (isActive) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    };

    let frame = 0;
    const updateScrollEffects = () => {
      frame = 0;
      const scrollTop = window.scrollY;
      const scrollRange = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      root.style.setProperty('--page-progress', String(Math.min(scrollTop / scrollRange, 1)));
      header?.classList.toggle('is-scrolled', scrollTop > 48);

      parallaxElements.forEach((element) => {
        const rect = element.getBoundingClientRect();
        const distance = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight;
        const speed = Number(element.dataset.parallax || 28);
        element.style.setProperty('--parallax-y', `${distance * speed}px`);
      });
      updateActiveNavigation();
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(updateScrollEffects);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateScrollEffects();

    return () => {
      observer.disconnect();
      document.removeEventListener('click', onInternalNavigation);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
      root.classList.remove('motion-ready');
    };
  }, []);

  return null;
}
