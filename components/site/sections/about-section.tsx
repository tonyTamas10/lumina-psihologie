import { Check } from 'lucide-react';
import { aboutFacts, siteConfig } from '@/content/site-content';

export function AboutSection() {
  return (
    <section id="despre" data-reveal className="bg-[#f3efe7] px-5 py-24 md:px-10 md:py-32 lg:px-16 lg:py-40">
      <div className="mx-auto grid max-w-[1312px] gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
        <div data-reveal="scale" className="profile-composition">
          <span className="profile-vertical-label">PSIHOLOGIE · PREZENȚĂ · SCHIMBARE</span>
          <div className="profile-arch">
            <div className="profile-rings" aria-hidden="true"><i /><i /><i /></div>
            <div className="profile-monogram">A<span>I</span></div>
            <div className="relative z-10 mt-8 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#173c35]">{siteConfig.practitioner}</p>
              <p className="mx-auto mt-3 max-w-[260px] text-sm leading-6 text-[#5b6d66]">{siteConfig.role}</p>
            </div>
          </div>
          <div className="profile-credential"><Check size={14} /><span>Membru CPR</span><strong>Cod personal / 00000</strong></div>
          <blockquote className="profile-quote">„Relația terapeutică este locul în care schimbarea devine posibilă.”</blockquote>
        </div>
        <div className="lg:pt-12">
          <p className="eyebrow">04 · Despre mine</p>
          <h2 data-reveal="right" className="section-title mt-8">Prezență caldă. <span className="font-serif italic text-[#7d6943]">Curiozitate reală.</span> Onestitate.</h2>
          <p data-reveal="up" data-delay="1" className="mt-9 max-w-xl text-lg leading-8 text-[#294c44]">Cred că terapia funcționează atunci când te simți văzut, nu analizat. Când poți fi sincer fără să te temi că ești „prea mult” sau „nu suficient”.</p>
          <p data-reveal="up" data-delay="2" className="mt-6 max-w-xl text-[15px] leading-7 text-[#61716c]">În cabinet, îți ofer o relație terapeutică sigură și un cadru clar. Mă interesează nu doar ce ți s-a întâmplat, ci și felul unic în care ai învățat să supraviețuiești — și ce ai nevoie acum pentru a trăi mai liber.</p>
          <div className="about-facts mt-12">
            {aboutFacts.map((item, index) => (
              <div key={item.number} data-reveal="right" data-delay={String(index)}><span>{item.number}</span><p><small>{item.label}</small>{item.value}</p></div>
            ))}
          </div>
          <div data-reveal="clip" className="mt-10 flex items-center gap-4"><span className="h-px w-14 bg-[#a98c58]" /><p className="font-serif text-lg italic text-[#7d6943]">Sunt aici să ascult. Și să construim împreună.</p></div>
        </div>
      </div>
    </section>
  );
}
