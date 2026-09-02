import { ArrowDown } from 'lucide-react';
import { ServiceExplorer } from '@/components/site/service-explorer';

export function ServicesSection() {
  return (
    <section id="servicii" className="relative overflow-hidden bg-[#e3ddd1] px-5 py-24 md:px-10 md:py-32 lg:px-16 lg:py-40">
      <div className="absolute -left-32 top-40 size-72 rounded-full border border-[#173c35]/10" aria-hidden="true" />
      <div className="mx-auto max-w-[1312px]">
        <header className="services-intro">
          <div data-reveal="clip" className="services-intro-rail">
            <span className="services-intro-number">02</span>
            <span className="services-intro-label">Servicii psihologice</span>
            <span className="services-intro-count">06 opțiuni · cabinet &amp; online</span>
          </div>

          <div className="services-intro-grid">
            <div data-reveal="left" className="services-intro-title">
              <p>Alege punctul de pornire</p>
              <h2>Sprijin potrivit pentru <em>ceea ce trăiești acum.</em></h2>
            </div>

            <aside data-reveal="right" className="services-intro-guide" aria-label="Cum alegi serviciul potrivit">
              <span>Nu trebuie să alegi perfect din prima</span>
              <p>Fiecare serviciu răspunde unei nevoi diferite — individual, în cuplu, pentru familie sau pentru o evaluare specifică. Dacă nu este clar ce ți se potrivește, stabilim împreună la prima discuție.</p>
              <a href="#lista-servicii">Explorează cele 6 servicii <i aria-hidden="true"><ArrowDown size={14} strokeWidth={1.6} /></i></a>
            </aside>
          </div>
        </header>

        <div id="lista-servicii" data-reveal className="mt-16 scroll-mt-28 lg:mt-20"><ServiceExplorer /></div>
      </div>
    </section>
  );
}
