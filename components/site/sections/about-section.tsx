import { Check } from 'lucide-react';
import { aboutFacts, aboutPrinciples, siteConfig } from '@/content/site-content';

export function AboutSection() {
  return (
    <section id="despre" data-reveal className="about-section bg-[#f3efe7] px-5 py-24 md:px-10 md:py-32 lg:px-16 lg:py-40">
      <div className="about-layout mx-auto grid max-w-[1312px] gap-16 lg:grid-cols-[0.88fr_1.12fr] lg:gap-24">
        <div data-reveal="scale" className="profile-composition">
          <span className="profile-vertical-label">PSIHOLOGIE · PREZENȚĂ · SCHIMBARE</span>
          <div className="profile-arch">
            <div className="profile-rings" aria-hidden="true"><i /><i /><i /></div>
            <div className="profile-card-label"><span>04</span><span>Despre practician</span></div>
            <div className="profile-identity">
              <div className="profile-monogram">A<span>I</span></div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#173c35]">{siteConfig.practitioner}</p>
              <p className="mx-auto mt-3 max-w-[260px] text-sm leading-6 text-[#5b6d66]">{siteConfig.role}</p>
            </div>
            <p className="profile-card-note">O prezență atentă, pentru conversații care au nevoie de timp și siguranță.</p>
          </div>
          <div data-reveal="right" data-delay="1" className="profile-credential">
            <span className="profile-credential-icon"><Check size={14} aria-hidden="true" /></span>
            <span>Membru CPR</span>
            <strong>Cod personal / 00000</strong>
          </div>
          <blockquote data-reveal="left" data-delay="2" className="profile-quote">
            <span>Principiul meu</span>
            <p>„Relația terapeutică este locul în care schimbarea devine posibilă.”</p>
          </blockquote>
        </div>
        <div className="about-story lg:pt-8">
          <p className="eyebrow">04 · Despre mine și felul în care lucrăm</p>
          <h2 data-reveal="right" className="section-title mt-8">Nu trebuie să ai toate răspunsurile. <span className="font-serif italic text-[#7d6943]">Le putem căuta împreună.</span></h2>

          <div data-reveal="up" data-delay="1" className="about-thesis">
            <span>Mai întâi, relația</span>
            <p>Rolul meu nu este să îți spun cine ar trebui să fii, ci să te ajut să înțelegi ce simți, ce se repetă și de ce ai nevoie acum.</p>
          </div>

          <div className="about-principles" aria-label="Cum lucrăm împreună">
            <p className="about-principles-label">Cum lucrăm împreună</p>
            {aboutPrinciples.map((item, index) => (
              <article key={item.number} data-reveal="right" data-delay={String(index)} className="about-principle">
                <span>{item.number}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="about-facts">
            {aboutFacts.map((item, index) => (
              <div key={item.number} data-reveal="right" data-delay={String(index)}><span>{item.number}</span><p><small>{item.label}</small>{item.value}</p></div>
            ))}
          </div>
          <div data-reveal="clip" className="about-closing"><span /><p>Începem cu ce este viu pentru tine acum.</p></div>
        </div>
      </div>
    </section>
  );
}
