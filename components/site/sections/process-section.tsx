import { ArrowDownRight } from 'lucide-react';
import { processSteps } from '@/content/site-content';

export function ProcessSection() {
  return (
    <section id="proces" data-header-tone="green" className="process-section relative overflow-hidden bg-[#173c35] px-5 py-24 text-[#f5f0e7] md:px-10 md:py-32 lg:px-16 lg:py-40">
      <div className="mx-auto max-w-[1312px]">
        <div className="grid gap-16 lg:grid-cols-[.82fr_1.18fr] lg:gap-24">
          <div data-reveal="left" className="lg:sticky lg:top-32 lg:h-fit">
            <p className="eyebrow text-[#cbb991] before:bg-[#cbb991]">03 · Procesul</p>
            <h2 className="mt-8 max-w-xl text-[clamp(3rem,5vw,5.5rem)] font-normal leading-[0.95] tracking-[-0.055em]">Un proces clar. <span className="font-serif italic text-[#dbc9a7]">Niciodată rigid.</span></h2>
            <p className="mt-8 max-w-md text-base leading-8 text-[#dbe7e2]/72">Nu ai nevoie de un plan perfect. Doar de suficientă curiozitate cât să începem.</p>
            <div className="process-compass mt-12" aria-hidden="true"><span>început</span><i /><span>evoluție</span></div>
          </div>
          <ol className="process-cards">
            {processSteps.map((item, index) => (
              <li key={item.number} data-reveal={index % 2 ? 'right' : 'up'} data-delay={String(index % 3)} className="process-card group">
                <div className="flex items-start justify-between gap-5"><span className="process-card-number">{item.number}</span><span className="rounded-full border border-white/20 px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] text-white/62">{item.meta}</span></div>
                <h3 className="mt-16 text-3xl font-normal tracking-[-0.04em] md:text-4xl">{item.title}</h3>
                <p className="mt-5 max-w-lg text-sm leading-7 text-white/68">{item.text}</p>
                <ArrowDownRight className="process-card-arrow" size={30} strokeWidth={1.15} aria-hidden="true" />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
