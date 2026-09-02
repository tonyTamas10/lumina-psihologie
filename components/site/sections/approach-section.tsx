import { Fragment } from 'react';
import { Leaf } from 'lucide-react';
import { approachSignals, approachSteps, valueRailItems } from '@/content/site-content';

export function ApproachSection() {
  return (
    <>
      <section id="abordare" className="manifesto-section relative overflow-hidden bg-[#f3efe7] px-5 py-24 md:px-10 md:py-32 lg:px-16 lg:py-40">
        <span className="manifesto-number" aria-hidden="true">01</span>
        <div className="mx-auto max-w-[1312px]">
          <div className="grid gap-12 lg:grid-cols-[0.64fr_1.36fr] lg:gap-24">
            <div data-reveal="left" className="relative z-10">
              <p className="eyebrow">01 · Abordare</p>
              <div className="approach-seal mt-12 hidden lg:grid">
                <Leaf size={28} strokeWidth={1.1} />
                <span>nu ai nevoie<br />de un diagnostic<br />ca să începi</span>
              </div>
            </div>
            <div className="relative z-10">
              <p data-reveal="clip" className="mb-7 font-serif text-xl italic text-[#8a744a]">Mai întâi, facem loc.</p>
              <h2 data-reveal="up" data-delay="1" className="section-title max-w-4xl">Nu trebuie să fii <span className="relative inline-block font-serif italic text-[#7d6943] after:absolute after:-bottom-2 after:left-0 after:h-px after:w-full after:bg-[#a98c58]/45">„bine”</span> înainte să intri pe ușă.</h2>
            </div>
          </div>

          <div data-reveal="scale" className="approach-guide mt-16 lg:mt-24">
            <div data-reveal="left" className="approach-guide-intro">
              <span className="approach-guide-kicker">Un punct de orientare</span>
              <p className="approach-guide-question">Poate fi un moment bun să ceri sprijin dacă…</p>
              <p className="approach-guide-lead">Nu trebuie să aștepți ca lucrurile să devină insuportabile. Uneori, primul semn este doar senzația că ai obosit să le duci la fel.</p>
              <span className="approach-guide-note">Nu este o listă de diagnostic, ci o invitație la reflecție.</span>
            </div>
            <ul className="approach-signals" aria-label="Situații în care terapia poate fi de ajutor">
              {approachSignals.map((item, index) => (
                <li key={item.number} data-reveal="up" data-delay={String(index % 3)} className="approach-signal">
                  <div className="approach-signal-top"><span>{item.number}</span><i aria-hidden="true" /></div>
                  <h3>{item.title}</h3><p>{item.text}</p>
                </li>
              ))}
            </ul>
          </div>

          <div data-reveal="up" className="approach-method mt-12 lg:mt-16">
            <div data-reveal="clip" className="approach-method-intro">
              <span>Cum lucrăm</span>
              <p>Nu primești o rețetă. Construim împreună un mod mai clar de a înțelege ce se întâmplă și ce poți face diferit.</p>
            </div>
            <div className="approach-method-steps">
              {approachSteps.map((item, index) => (
                <article key={item.number} data-reveal="up" data-delay={String(index)} className="approach-method-step">
                  <span>{item.number}</span><h3>{item.title}</h3><p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="value-rail" aria-hidden="true">
        <div className="value-rail-track">
          {[...valueRailItems, ...valueRailItems].map((item, index) => (
            <Fragment key={`${item}-${index}`}><span>{item}</span><i>✦</i></Fragment>
          ))}
        </div>
      </div>
    </>
  );
}
