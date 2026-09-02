import { ServiceExplorer } from '@/components/site/service-explorer';

export function ServicesSection() {
  return (
    <section id="servicii" className="relative overflow-hidden bg-[#e3ddd1] px-5 py-24 md:px-10 md:py-32 lg:px-16 lg:py-40">
      <div className="absolute -left-32 top-40 size-72 rounded-full border border-[#173c35]/10" aria-hidden="true" />
      <div className="mx-auto max-w-[1312px]">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
          <div data-reveal><p className="eyebrow">02 · Servicii</p><h2 className="section-title mt-8 max-w-2xl">Sprijin potrivit pentru locul în care ești.</h2></div>
          <div data-reveal className="flex items-end justify-between gap-8 lg:pb-3">
            <p className="max-w-lg text-[15px] leading-7 text-[#60736d]">De la consiliere individuală și terapie de cuplu, până la evaluări psihologice și ședințe online. Alege punctul de pornire, iar detaliile le clarificăm împreună.</p>
            <span className="hidden text-[10px] font-semibold uppercase tracking-[0.18em] text-[#77847f] md:block">Selectează un serviciu ↓</span>
          </div>
        </div>
        <div data-reveal className="mt-16"><ServiceExplorer /></div>
      </div>
    </section>
  );
}
