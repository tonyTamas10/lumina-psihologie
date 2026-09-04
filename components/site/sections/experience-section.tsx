import { experienceAssurances, experienceEntries } from '@/content/site-content';

export function ExperienceSection() {
  return (
    <section id="experienta" data-header-tone="deep" className="relative overflow-hidden bg-[#102b27] px-5 py-24 text-[#f5f0e7] md:px-10 md:py-32 lg:px-16 lg:py-40">
      <span className="experience-watermark" aria-hidden="true">EXPERIENȚĂ</span>
      <div className="pointer-events-none absolute -right-48 top-12 size-[520px] rounded-full border border-[#d6c39d]/10" />
      <div className="pointer-events-none absolute -right-24 top-36 size-[330px] rounded-full border border-[#d6c39d]/10" />
      <div className="mx-auto grid max-w-[1312px] gap-20 lg:grid-cols-[0.78fr_1.22fr] lg:gap-28">
        <div className="lg:sticky lg:top-24 lg:h-fit" data-reveal>
          <p className="eyebrow text-[#cbb991] before:bg-[#cbb991]">05 · Experiență</p>
          <h2 className="mt-8 max-w-xl text-[clamp(3rem,5.6vw,6.2rem)] font-normal leading-[0.92] tracking-[-0.06em]">Un parcurs construit prin prezență.</h2>
          <p className="mt-8 max-w-md text-[15px] leading-7 text-white/68">Un parcurs profesional nu este doar o succesiune de diplome. Este felul în care formarea, practica și reflecția se întâlnesc în fiecare conversație.</p>
          <div className="experience-assurances mt-12 max-w-md">
            {experienceAssurances.map((item, index) => (
              <div key={item.title} data-reveal="up" data-delay={String(index)}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <p><strong>{item.title}</strong><small>{item.text}</small></p>
              </div>
            ))}
          </div>
        </div>
        <div className="experience-track">
          {experienceEntries.map((item, index) => (
            <article key={item.year} data-reveal className="experience-entry group">
              <div className="experience-dot"><span>{String(index + 1).padStart(2, '0')}</span></div>
              <div className="experience-panel">
                <div className="flex flex-wrap items-center justify-between gap-3"><span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#cbb991]">{item.label}</span><span className="rounded-full border border-white/20 px-3 py-1.5 text-[10px] tracking-[0.14em] text-white/62">{item.year}</span></div>
                <h3 className="mt-9 text-3xl font-normal tracking-[-0.04em] md:text-4xl">{item.title}</h3>
                <p className="mt-5 max-w-xl text-sm leading-7 text-white/68">{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
