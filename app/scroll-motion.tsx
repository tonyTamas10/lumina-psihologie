'use client';

import { useEffect } from 'react';

export function ScrollMotion() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('motion-ready');
    const header = document.querySelector<HTMLElement>('.site-header');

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
      { rootMargin: '0px 0px -10% 0px', threshold: 0.08 },
    );

    elements.forEach((element, index) => {
      element.style.setProperty('--reveal-order', element.dataset.delay ?? String(index % 3));
      observer.observe(element);
    });

    let frame = 0;
    const updateScrollEffects = () => {
      frame = 0;
      const scrollTop = window.scrollY;
      const scrollRange = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      root.style.setProperty('--page-progress', String(Math.min(scrollTop / scrollRange, 1)));
      header?.classList.toggle('is-scrolled', scrollTop > 48);

      document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((element) => {
        const rect = element.getBoundingClientRect();
        const distance = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight;
        const speed = Number(element.dataset.parallax || 28);
        element.style.setProperty('--parallax-y', `${distance * speed}px`);
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(updateScrollEffects);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    updateScrollEffects();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
      root.classList.remove('motion-ready');
    };
  }, []);

  return null;
}
