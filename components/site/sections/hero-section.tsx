import Image from 'next/image';
import { ArrowDown, ArrowUpRight } from 'lucide-react';

export function HeroSection() {
  return (
    <section id="acasa" className="relative min-h-[760px] bg-[#173c35] sm:min-h-[820px] lg:min-h-screen">
      <div className="hero-media absolute inset-0 lg:left-[48%]" data-parallax="18">
        <Image src="/cabinet-lumina.jpg" alt="Interior cald și luminos al cabinetului de psihologie Lumina" fill priority sizes="(min-width: 1024px) 52vw, 100vw" className="object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#102f2b]/50 via-[#102f2b]/10 to-[#102f2b]/80 lg:bg-gradient-to-r lg:from-[#173c35] lg:via-[#173c35]/10 lg:to-transparent" />
      </div>
      <div className="hero-outline" aria-hidden="true" />
      <div className="hero-section-index hidden lg:flex" aria-hidden="true"><span>01</span><i /><span>07</span></div>
      <p className="hero-ghost-word hidden xl:block" aria-hidden="true">LUMINA</p>
      <div className="relative z-10 mx-auto flex min-h-[760px] max-w-[1440px] items-end px-5 pb-10 pt-32 sm:min-h-[820px] md:px-10 lg:min-h-screen lg:items-center lg:px-16 lg:pb-16">
        <div className="max-w-[760px] pb-10 lg:pb-0">
          <div className="mb-7 flex items-center gap-3 reveal" style={{ animationDelay: '100ms' }}>
            <span className="h-px w-8 bg-[#c8aa73]" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#dbc9a7]">Psihoterapie pentru adulți · în cabinet &amp; online</p>
          </div>
          <h1 className="hero-title reveal relative font-heading text-[clamp(3.8rem,7vw,7.3rem)] font-normal leading-[0.88] tracking-[-0.06em] text-[#f5f0e7]" style={{ animationDelay: '180ms' }}>
            Un loc pentru <span className="block font-serif italic text-[#d9c6a4]">ce simți.</span>
          </h1>
          <p className="reveal mt-8 max-w-lg text-base leading-7 text-[#e5eee9]/75 md:text-lg md:leading-8" style={{ animationDelay: '260ms' }}>
            Uneori, primul pas nu este să ai toate răspunsurile. Este să găsești un spațiu sigur în care să poți pune întrebările potrivite.
          </p>
          <div className="reveal mt-10 flex flex-wrap items-center gap-4" style={{ animationDelay: '340ms' }}>
            <a href="#programare" className="button-primary">Începe cu o conversație <ArrowUpRight size={18} strokeWidth={1.6} /></a>
            <a href="#abordare" className="hero-secondary-action inline-flex min-h-12 items-center gap-3 px-3 py-3 text-sm font-medium text-white/80 transition hover:text-white">Descoperă abordarea <ArrowDown size={16} strokeWidth={1.5} aria-hidden="true" /></a>
          </div>
          <ul className="hero-assurances reveal" style={{ animationDelay: '420ms' }} aria-label="Repere importante">
            <li>Confidențial</li><li>În cabinet sau online</li><li>Ritmul tău</li>
          </ul>
        </div>
      </div>
      <a href="#abordare" className="hero-scroll-cue hidden lg:flex" aria-label="Derulează spre secțiunea următoare"><span>Scroll pentru a descoperi</span><i /></a>
    </section>
  );
}
