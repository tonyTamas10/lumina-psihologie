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

    const sectionFromHash = (hash: string) =>
      hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;

    // Derularea mută doar ochiul; fără asta, tastatura și cititoarele de ecran
    // rămân la linkul apăsat, undeva în urma conținutului afișat.
    const moveFocusTo = (section: HTMLElement) => {
      if (!section.hasAttribute('tabindex')) section.setAttribute('tabindex', '-1');
      section.focus({ preventScroll: true });
    };

    // Poziția de oprire ține cont de bara fixă, declarată în CSS prin
    // scroll-margin-top, ca titlul secțiunii să nu ajungă sub ea.
    const restingPositionOf = (section: HTMLElement) => {
      const offset = Number.parseFloat(getComputedStyle(section).scrollMarginTop) || 0;
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 0);
      return Math.min(Math.max(section.getBoundingClientRect().top + window.scrollY - offset, 0), maxScroll);
    };

    let scrollFrame = 0;
    const stopScrollAnimation = () => {
      if (!scrollFrame) return;
      cancelAnimationFrame(scrollFrame);
      scrollFrame = 0;
      root.style.scrollBehavior = '';
    };

    const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

    const scrollToSection = (section: HTMLElement, animate: boolean) => {
      stopScrollAnimation();
      const target = restingPositionOf(section);
      const start = window.scrollY;
      const distance = target - start;

      if (!animate || reducedMotion || Math.abs(distance) < 2) {
        window.scrollTo(0, target);
        return;
      }

      // Durata crește cu distanța, dar sublinear și plafonat: drumul dintre două
      // secțiuni vecine rămâne prompt, iar traversarea întregii pagini nu devine
      // o așteptare. Easing simetric, fără accelerări bruște la capete.
      const duration = Math.min(1250, Math.max(640, Math.abs(distance) ** 0.8));
      const startTime = performance.now();
      // Regula CSS scroll-behavior ar încerca să netezească fiecare pas al
      // animației noastre; o suspendăm cât timp conducem noi derularea.
      root.style.scrollBehavior = 'auto';

      const step = (now: number) => {
        const progress = Math.min((now - startTime) / duration, 1);
        window.scrollTo(0, start + distance * easeInOutCubic(progress));
        if (progress < 1) {
          scrollFrame = requestAnimationFrame(step);
        } else {
          scrollFrame = 0;
          root.style.scrollBehavior = '';
        }
      };
      scrollFrame = requestAnimationFrame(step);
    };

    const goToSection = (section: HTMLElement, animate: boolean) => {
      moveFocusTo(section);
      scrollToSection(section, animate);
    };

    // Orice intenție de derulare a utilizatorului oprește animația: a te lupta cu
    // pagina care fuge singură este mai enervant decât un salt brusc.
    const scrollKeys = new Set(['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ']);
    const onUserScrollIntent = (event: Event) => {
      if (event.type === 'keydown' && !scrollKeys.has((event as KeyboardEvent).key)) return;
      stopScrollAnimation();
    };
    window.addEventListener('wheel', onUserScrollIntent, { passive: true });
    window.addEventListener('touchstart', onUserScrollIntent, { passive: true });
    window.addEventListener('keydown', onUserScrollIntent, { passive: true });

    // O adresă partajată către o secțiune trebuie să deschidă acea secțiune.
    const initialSection = sectionFromHash(window.location.hash);
    if (initialSection) {
      window.requestAnimationFrame(() => goToSection(initialSection, false));
    }

    const onInternalNavigation = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!target?.hash) return;
      const section = sectionFromHash(target.hash);
      if (!section) return;

      // Adresa reflectă secțiunea vizibilă, deci linkul poate fi copiat, salvat
      // la favorite, iar butonul „înapoi” chiar se întoarce de unde ai plecat.
      event.preventDefault();
      window.history.pushState(null, '', target.hash);
      goToSection(section, true);
    };
    document.addEventListener('click', onInternalNavigation);

    const onPopState = () => {
      const section = sectionFromHash(window.location.hash);
      if (section) goToSection(section, true);
      else window.scrollTo({ top: 0, left: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    };
    window.addEventListener('popstate', onPopState);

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

    // Bara plutește peste conținut, deci nuanța ei o dă secțiunea aflată exact sub
    // ea, nu secțiunea „activă” din meniu.
    const tonedSections = Array.from(document.querySelectorAll<HTMLElement>('[data-header-tone]'));
    const headerMidline = 44;

    const updateHeaderTone = () => {
      const behind = tonedSections.find((section) => {
        const rect = section.getBoundingClientRect();
        return rect.top <= headerMidline && rect.bottom > headerMidline;
      });
      if (behind?.dataset.headerTone) header?.setAttribute('data-tone', behind.dataset.headerTone);
    };

    let frame = 0;
    const updateScrollEffects = () => {
      frame = 0;
      const scrollTop = window.scrollY;
      const scrollRange = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      root.style.setProperty('--page-progress', String(Math.min(scrollTop / scrollRange, 1)));
      header?.classList.toggle('is-scrolled', scrollTop > 48);
      updateHeaderTone();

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
      stopScrollAnimation();
      document.removeEventListener('click', onInternalNavigation);
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('wheel', onUserScrollIntent);
      window.removeEventListener('touchstart', onUserScrollIntent);
      window.removeEventListener('keydown', onUserScrollIntent);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
      root.classList.remove('motion-ready');
    };
  }, []);

  return null;
}
