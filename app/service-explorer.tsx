'use client';

import { useState } from 'react';

const services = [
  {
    id: 'individual',
    number: '01',
    title: 'Consiliere individuală',
    kicker: 'Pentru tine',
    text: 'Un spațiu unu-la-unu pentru anxietate, stres, epuizare, stimă de sine, dificultăți relaționale sau perioade în care simți că ai pierdut direcția.',
    details: ['50 minute', 'Cabinet sau online', 'Adulți 18+'],
    themes: ['Anxietate', 'Burnout', 'Relații', 'Tranziții'],
  },
  {
    id: 'couple',
    number: '02',
    title: 'Psihoterapie de cuplu',
    kicker: 'Pentru voi',
    text: 'Pentru cupluri care vor să înțeleagă conflictele repetitive, să repare conexiunea și să construiască un mod mai sigur de a comunica.',
    details: ['75 minute', 'În cabinet', 'Ritm stabilit împreună'],
    themes: ['Comunicare', 'Încredere', 'Intimitate', 'Separare'],
  },
  {
    id: 'weapon',
    number: '03',
    title: 'Evaluare port-armă',
    kicker: 'Evaluare avizată',
    text: 'Evaluare psihologică realizată într-un cadru profesionist și confidențial. Documentele necesare și etapele evaluării se confirmă înaintea programării.',
    details: ['În cabinet', 'Doar cu programare', 'Eliberare documente'],
    themes: ['Interviu', 'Probe specifice', 'Aviz psihologic'],
  },
  {
    id: 'online',
    number: '04',
    title: 'Psihoterapie online',
    kicker: 'De oriunde',
    text: 'Aceeași prezență și continuitate terapeutică, într-un format flexibil, potrivit dacă locuiești în alt oraș, călătorești sau preferi spațiul propriu.',
    details: ['50 minute', 'Apel video', 'Program flexibil'],
    themes: ['Individual', 'Continuitate', 'Accesibilitate'],
  },
  {
    id: 'clinical',
    number: '05',
    title: 'Evaluare psihologică',
    kicker: 'Claritate clinică',
    text: 'Evaluare structurată pentru înțelegerea funcționării emoționale și cognitive, urmată de feedback clar și recomandări adaptate situației tale.',
    details: ['1–2 întâlniri', 'În cabinet', 'Raport la cerere'],
    themes: ['Evaluare clinică', 'Feedback', 'Recomandări'],
  },
  {
    id: 'parents',
    number: '06',
    title: 'Consiliere parentală',
    kicker: 'Pentru familie',
    text: 'Sprijin pentru părinți care vor să înțeleagă mai bine nevoile copilului, dinamica familiei și propriile reacții în momentele dificile.',
    details: ['50 minute', 'Cabinet sau online', 'Părinte / părinți'],
    themes: ['Limite', 'Conectare', 'Reglare emoțională'],
  },
];

export function ServiceExplorer() {
  const [activeId, setActiveId] = useState(services[0].id);
  const active = services.find((service) => service.id === activeId) ?? services[0];

  return (
    <div className="service-explorer">
      <div className="service-index" role="tablist" aria-label="Servicii disponibile">
        {services.map((service, index) => (
          <button
            key={service.id}
            type="button"
            role="tab"
            aria-selected={active.id === service.id}
            aria-controls="service-detail"
            data-reveal="left"
            data-delay={String(index % 3)}
            className="service-index-button"
            onClick={() => setActiveId(service.id)}
          >
            <span className="service-index-number">{service.number}</span>
            <span>{service.title}</span>
            <span className="service-index-arrow">↗</span>
          </button>
        ))}
      </div>

      <article id="service-detail" role="tabpanel" key={active.id} className="service-detail">
        <span className="service-detail-label" aria-hidden="true">SERVICE / {active.number}</span>
        <div className="service-orbit" aria-hidden="true"><span>{active.number}</span></div>
        <div className="relative z-10">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#cbb991]">{active.kicker}</p>
          <h3 className="mt-8 max-w-xl text-[clamp(2.6rem,4vw,4.8rem)] font-normal leading-[0.94] tracking-[-0.055em] text-[#f5f0e7]">{active.title}</h3>
          <p className="mt-7 max-w-xl text-[15px] leading-7 text-white/60">{active.text}</p>
          <div className="mt-9 flex flex-wrap gap-2">
            {active.themes.map((theme) => <span key={theme} className="rounded-full border border-white/15 px-3 py-2 text-[10px] uppercase tracking-[0.12em] text-white/55">{theme}</span>)}
          </div>
        </div>
        <div className="relative z-10 mt-14 grid gap-px overflow-hidden rounded-xl bg-white/10 sm:grid-cols-3">
          {active.details.map((detail) => <div key={detail} className="bg-[#1a4038] px-4 py-5 text-center text-[11px] uppercase tracking-[0.12em] text-white/65">{detail}</div>)}
        </div>
        <a href="#programare" className="relative z-10 mt-8 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#dbc9a7] transition hover:text-white">Solicită o programare <span aria-hidden="true">→</span></a>
      </article>
    </div>
  );
}
