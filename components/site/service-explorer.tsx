'use client';

import { useEffect, useRef, useState } from 'react';
import { services } from '@/content/site-content';

type ServiceId = (typeof services)[number]['id'];

export function ServiceExplorer() {
  const [selectedId, setSelectedId] = useState<ServiceId>(services[0].id);
  const [displayedId, setDisplayedId] = useState<ServiceId>(services[0].id);
  const [isLeaving, setIsLeaving] = useState(false);
  const transitionTimer = useRef<number | null>(null);
  const active = services.find((service) => service.id === displayedId) ?? services[0];

  useEffect(() => () => {
    if (transitionTimer.current !== null) window.clearTimeout(transitionTimer.current);
  }, []);

  const selectService = (serviceId: ServiceId) => {
    if (serviceId === selectedId && !isLeaving) return;

    setSelectedId(serviceId);
    if (transitionTimer.current !== null) window.clearTimeout(transitionTimer.current);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayedId(serviceId);
      setIsLeaving(false);
      return;
    }

    if (serviceId === displayedId) {
      setIsLeaving(false);
      return;
    }

    setIsLeaving(true);
    transitionTimer.current = window.setTimeout(() => {
      setDisplayedId(serviceId);
      setIsLeaving(false);
      transitionTimer.current = null;
    }, 240);
  };

  return (
    <div className="service-explorer">
      <div className="service-index" role="tablist" aria-label="Servicii disponibile">
        {services.map((service, index) => (
          <button
            key={service.id}
            type="button"
            role="tab"
            id={`service-tab-${service.id}`}
            aria-selected={selectedId === service.id}
            aria-controls="service-detail"
            data-reveal="left"
            data-delay={String(index % 3)}
            className="service-index-button"
            onClick={() => selectService(service.id)}
          >
            <span className="service-index-number">{service.number}</span>
            <span>{service.title}</span>
            <span className="service-index-arrow">↗</span>
          </button>
        ))}
      </div>

      <article
        id="service-detail"
        role="tabpanel"
        key={active.id}
        aria-labelledby={`service-tab-${active.id}`}
        aria-live="polite"
        data-phase={isLeaving ? 'leaving' : 'idle'}
        className="service-detail"
      >
        <span className="service-detail-label" aria-hidden="true">SERVICE / {active.number}</span>
        <div className="service-orbit" aria-hidden="true"><span>{active.number}</span></div>
        <div className="service-detail-copy relative z-10">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#cbb991]">{active.kicker}</p>
          <h3 className="mt-8 max-w-xl text-[clamp(2.6rem,4vw,4.8rem)] font-normal leading-[0.94] tracking-[-0.055em] text-[#f5f0e7]">{active.title}</h3>
          <p className="mt-7 max-w-xl text-[15px] leading-7 text-white/60">{active.text}</p>
          <div className="mt-9 flex flex-wrap gap-2">
            {active.themes.map((theme) => <span key={theme} className="rounded-full border border-white/15 px-3 py-2 text-[10px] uppercase tracking-[0.12em] text-white/55">{theme}</span>)}
          </div>
        </div>
        <div className="service-detail-facts relative z-10 mt-14 grid gap-px overflow-hidden rounded-xl bg-white/10 sm:grid-cols-3">
          {active.details.map((detail) => <div key={detail} className="bg-[#1a4038] px-4 py-5 text-center text-[11px] uppercase tracking-[0.12em] text-white/65">{detail}</div>)}
        </div>
        <a href="#programare" className="service-detail-cta relative z-10 mt-8 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#dbc9a7] transition hover:text-white">Solicită o programare <span aria-hidden="true">→</span></a>
      </article>
    </div>
  );
}
