import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Leaf,
  MessageCircle,
} from 'lucide-react';
import { BookingForm } from './booking-form';
import { ScrollMotion } from './scroll-motion';
import { ServiceExplorer } from './service-explorer';

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-clip bg-background text-foreground">
      <ScrollMotion />
      <header className="site-header fixed inset-x-0 top-0 z-50">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-6 md:px-10 lg:px-16">
          <a href="#acasa" className="group flex items-center gap-3" aria-label="Lumina Psihologie — Acasă">
            <span className="logo-mark grid size-10 place-items-center rounded-full border border-white/25 bg-white/10 text-sm text-white backdrop-blur-md transition group-hover:bg-white/20">L</span>
            <span className="logo-type text-[13px] font-medium uppercase tracking-[0.2em] text-white">Lumina</span>
          </a>
          <nav className="hidden items-center gap-8 md:flex" aria-label="Navigație principală">
            <a href="#abordare" className="nav-link">Abordare</a>
            <a href="#servicii" className="nav-link">Servicii</a>
            <a href="#despre" className="nav-link">Despre mine</a>
            <a href="#experienta" className="nav-link">Experiență</a>
          </nav>
          <a href="#programare" className="header-cta inline-flex items-center gap-2 rounded-full bg-[#f3eee5] px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#173c35] transition hover:bg-white">
            <span className="hidden sm:inline">Programează o discuție</span><span className="sm:hidden">Programare</span>
            <ArrowUpRight size={15} strokeWidth={1.7} />
          </a>
        </div>
      </header>

      <section id="acasa" className="relative min-h-[820px] bg-[#173c35] lg:min-h-screen">
        <div className="hero-media absolute inset-0 lg:left-[48%]" data-parallax="18">
          <img src="/cabinet-lumina.png" alt="Interior cald și luminos al cabinetului de psihologie Lumina" className="h-full w-full object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#102f2b]/50 via-[#102f2b]/10 to-[#102f2b]/80 lg:bg-gradient-to-r lg:from-[#173c35] lg:via-[#173c35]/10 lg:to-transparent" />
        </div>
        <div className="hero-outline" aria-hidden="true" />
        <div className="hero-section-index hidden lg:flex" aria-hidden="true">
          <span>01</span><i /><span>07</span>
        </div>
        <p className="hero-ghost-word hidden xl:block" aria-hidden="true">LUMINA</p>
        <div className="relative z-10 mx-auto flex min-h-[820px] max-w-[1440px] items-end px-5 pb-12 pt-32 md:px-10 lg:min-h-screen lg:items-center lg:px-16 lg:pb-16">
          <div className="max-w-[760px] pb-10 lg:pb-0">
            <div className="mb-7 flex items-center gap-3 reveal" style={{ animationDelay: '100ms' }}>
              <span className="h-px w-8 bg-[#c8aa73]" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#dbc9a7]">Psihoterapie pentru adulți · București & online</p>
            </div>
            <h1 className="reveal relative font-heading text-[clamp(3.8rem,7vw,7.3rem)] font-normal leading-[0.88] tracking-[-0.06em] text-[#f5f0e7]" style={{ animationDelay: '180ms' }}>
              Un loc pentru <span className="block font-serif italic text-[#d9c6a4]">ce simți.</span>
            </h1>
            <p className="reveal mt-8 max-w-lg text-base leading-7 text-[#e5eee9]/75 md:text-lg md:leading-8" style={{ animationDelay: '260ms' }}>
              Uneori, primul pas nu este să ai toate răspunsurile. Este să găsești un spațiu sigur în care să poți pune întrebările potrivite.
            </p>
            <div className="reveal mt-10 flex flex-wrap items-center gap-4" style={{ animationDelay: '340ms' }}>
              <a href="#programare" className="button-primary">Începe cu o conversație <ArrowUpRight size={18} strokeWidth={1.6} /></a>
              <a href="#abordare" className="inline-flex items-center gap-3 px-3 py-4 text-sm font-medium text-white/80 transition hover:text-white">Descoperă abordarea <ArrowDown size={16} strokeWidth={1.5} /></a>
            </div>
          </div>
        </div>
        <div className="hero-note hidden lg:block">
          <div className="flex items-center justify-between gap-8">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#173c35]/55">Primul pas</span>
            <span className="size-2 rounded-full bg-[#658b7f] shadow-[0_0_0_5px_rgba(101,139,127,.14)]" />
          </div>
          <p className="mt-6 font-serif text-2xl italic leading-tight text-[#173c35]">O conversație de cunoaștere.</p>
          <div className="mt-6 flex items-center justify-between border-t border-[#173c35]/15 pt-4 text-[10px] uppercase tracking-[0.13em] text-[#173c35]/55">
            <span>15 minute</span><span>fără cost</span>
          </div>
        </div>
        <a href="#abordare" className="hero-scroll-cue hidden lg:flex" aria-label="Derulează spre secțiunea următoare"><span>Scroll pentru a descoperi</span><i /></a>
      </section>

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
              <h2 data-reveal="up" data-delay="1" className="section-title max-w-4xl">
                Nu trebuie să fii <span className="relative inline-block font-serif italic text-[#7d6943] after:absolute after:-bottom-2 after:left-0 after:h-px after:w-full after:bg-[#a98c58]/45">„bine”</span> înainte să intri pe ușă.
              </h2>
            </div>
          </div>

          <div className="approach-guide mt-16 lg:mt-24">
            <div data-reveal="left" className="approach-guide-intro">
              <span className="approach-guide-kicker">Un punct de orientare</span>
              <p className="approach-guide-question">Poate fi un moment bun să ceri sprijin dacă…</p>
              <p className="approach-guide-lead">Nu trebuie să aștepți ca lucrurile să devină insuportabile. Uneori, primul semn este doar senzația că ai obosit să le duci la fel.</p>
              <span className="approach-guide-note">Nu este o listă de diagnostic, ci o invitație la reflecție.</span>
            </div>

            <div className="approach-signals" role="list" aria-label="Situații în care terapia poate fi de ajutor">
              {[
                ['01', 'Mintea nu se oprește', 'Gânduri repetitive, scenarii și o stare de alertă care îți consumă energia.'],
                ['02', 'Funcționezi, dar ești epuizat(ă)', 'Din exterior pare că te descurci; în interior, nu mai rămâne spațiu pentru tine.'],
                ['03', 'Aceleași tipare revin', 'Conflicte, limite greu de pus sau relații în care ajungi mereu în același loc.'],
                ['04', 'Treci printr-o schimbare', 'O pierdere, o decizie sau un rol nou care îți cere să te reașezi.'],
              ].map(([number, title, text], index) => (
                <article key={number} role="listitem" data-reveal="up" data-delay={String(index % 3)} className="approach-signal">
                  <div className="approach-signal-top"><span>{number}</span><i aria-hidden="true" /></div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="approach-method mt-12 lg:mt-16">
            <div data-reveal="clip" className="approach-method-intro">
              <span>Cum lucrăm</span>
              <p>Nu primești o rețetă. Construim împreună un mod mai clar de a înțelege ce se întâmplă și ce poți face diferit.</p>
            </div>
            <div className="approach-method-steps">
              {[
                ['01', 'Clarificăm', 'Punem în cuvinte ce simți, ce te apasă și de ce ai nevoie acum.'],
                ['02', 'Înțelegem', 'Observăm tiparele, reacțiile și povestea din spatele lor, fără judecată.'],
                ['03', 'Exersăm', 'Transformăm înțelegerea în limite, alegeri și instrumente potrivite vieții tale.'],
              ].map(([number, title, text], index) => (
                <article key={number} data-reveal="up" data-delay={String(index)} className="approach-method-step">
                  <span>{number}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="value-rail" aria-hidden="true">
        <div className="value-rail-track">
          <span>claritate</span><i>✦</i><span>spațiu sigur</span><i>✦</i><span>ritmul tău</span><i>✦</i><span>prezență</span><i>✦</i><span>claritate</span><i>✦</i><span>spațiu sigur</span><i>✦</i><span>ritmul tău</span><i>✦</i><span>prezență</span><i>✦</i>
        </div>
      </div>

      <section id="servicii" className="relative overflow-hidden bg-[#e3ddd1] px-5 py-24 md:px-10 md:py-32 lg:px-16 lg:py-40">
        <div className="absolute -left-32 top-40 size-72 rounded-full border border-[#173c35]/10" aria-hidden="true" />
        <div className="mx-auto max-w-[1312px]">
          <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
            <div data-reveal>
              <p className="eyebrow">02 · Servicii</p>
              <h2 className="section-title mt-8 max-w-2xl">Sprijin potrivit pentru locul în care ești.</h2>
            </div>
            <div data-reveal className="flex items-end justify-between gap-8 lg:pb-3">
              <p className="max-w-lg text-[15px] leading-7 text-[#60736d]">De la consiliere individuală și terapie de cuplu, până la evaluări psihologice și ședințe online. Alege punctul de pornire, iar detaliile le clarificăm împreună.</p>
              <span className="hidden text-[10px] font-semibold uppercase tracking-[0.18em] text-[#77847f] md:block">Selectează un serviciu ↓</span>
            </div>
          </div>
          <div data-reveal className="mt-16"><ServiceExplorer /></div>
        </div>
      </section>

      <section className="process-section relative overflow-hidden bg-[#173c35] px-5 py-24 text-[#f5f0e7] md:px-10 md:py-32 lg:px-16 lg:py-40">
        <div className="mx-auto max-w-[1312px]">
          <div className="grid gap-16 lg:grid-cols-[.82fr_1.18fr] lg:gap-24">
            <div data-reveal="left" className="lg:sticky lg:top-32 lg:h-fit">
              <p className="eyebrow text-[#cbb991] before:bg-[#cbb991]">03 · Procesul</p>
              <h2 className="mt-8 max-w-xl text-[clamp(3rem,5vw,5.5rem)] font-normal leading-[0.95] tracking-[-0.055em]">Un proces clar. <span className="font-serif italic text-[#dbc9a7]">Niciodată rigid.</span></h2>
              <p className="mt-8 max-w-md text-base leading-8 text-[#dbe7e2]/65">Nu ai nevoie de un plan perfect. Doar de suficientă curiozitate cât să începem.</p>
              <div className="process-compass mt-12" aria-hidden="true"><span>început</span><i /><span>evoluție</span></div>
            </div>
            <ol className="process-cards">
              {[
                ['01', 'Ne auzim', 'O discuție de 15 minute, fără cost, ca să vedem dacă simți că putem lucra bine împreună.', '15 min'],
                ['02', 'Ne cunoaștem', 'Primele ședințe sunt despre contextul tău, nevoile tale și schimbarea pe care o cauți.', '1–2 ședințe'],
                ['03', 'Construim', 'Stabilim un ritm, o direcție și repere clare care se potrivesc vieții tale reale.', 'ritmul tău'],
                ['04', 'Reevaluăm', 'Observăm ce se schimbă, ajustăm procesul și consolidăm ceea ce începe să funcționeze.', 'împreună'],
              ].map(([n, title, text, meta], index) => (
                <li key={n} data-reveal={index % 2 ? 'right' : 'up'} data-delay={String(index % 3)} className="process-card group">
                  <div className="flex items-start justify-between gap-5">
                    <span className="process-card-number">{n}</span>
                    <span className="rounded-full border border-white/15 px-3 py-1.5 text-[9px] uppercase tracking-[0.14em] text-white/38">{meta}</span>
                  </div>
                  <h3 className="mt-16 text-3xl font-normal tracking-[-0.04em] md:text-4xl">{title}</h3>
                  <p className="mt-5 max-w-lg text-sm leading-7 text-white/55">{text}</p>
                  <span className="process-card-arrow" aria-hidden="true">↘</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="despre" data-reveal className="bg-[#f3efe7] px-5 py-24 md:px-10 md:py-32 lg:px-16 lg:py-40">
        <div className="mx-auto grid max-w-[1312px] gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <div data-reveal="scale" className="profile-composition">
            <span className="profile-vertical-label">PSIHOLOGIE · PREZENȚĂ · SCHIMBARE</span>
            <div className="profile-arch">
              <div className="profile-rings" aria-hidden="true"><i /><i /><i /></div>
              <div className="profile-monogram">A<span>I</span></div>
              <div className="relative z-10 mt-8 text-center">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#173c35]">Ana Ionescu</p>
                <p className="mx-auto mt-3 max-w-[260px] text-sm leading-6 text-[#5b6d66]">Psiholog clinician · Psihoterapeut integrativ</p>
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
              {[
                ['01', 'Formare', 'Psihoterapie integrativă'],
                ['02', 'Practică', 'Lucru individual cu adulți'],
                ['03', 'Cadru', 'Confidențial și colaborativ'],
              ].map(([n, label, value], index) => (
                <div key={n} data-reveal="right" data-delay={String(index)}><span>{n}</span><p><small>{label}</small>{value}</p></div>
              ))}
            </div>
            <div data-reveal="clip" className="mt-10 flex items-center gap-4"><span className="h-px w-14 bg-[#a98c58]" /><p className="font-serif text-lg italic text-[#7d6943]">Sunt aici să ascult. Și să construim împreună.</p></div>
          </div>
        </div>
      </section>

      <section id="experienta" className="relative overflow-hidden bg-[#102b27] px-5 py-24 text-[#f5f0e7] md:px-10 md:py-32 lg:px-16 lg:py-40">
        <span className="experience-watermark" aria-hidden="true">EXPERIENȚĂ</span>
        <div className="pointer-events-none absolute -right-48 top-12 size-[520px] rounded-full border border-[#d6c39d]/10" />
        <div className="pointer-events-none absolute -right-24 top-36 size-[330px] rounded-full border border-[#d6c39d]/10" />
        <div className="mx-auto grid max-w-[1312px] gap-20 lg:grid-cols-[0.78fr_1.22fr] lg:gap-28">
          <div className="lg:sticky lg:top-24 lg:h-fit" data-reveal>
            <p className="eyebrow text-[#cbb991] before:bg-[#cbb991]">05 · Experiență</p>
            <h2 className="mt-8 max-w-xl text-[clamp(3rem,5.6vw,6.2rem)] font-normal leading-[0.92] tracking-[-0.06em]">Un parcurs construit prin prezență.</h2>
            <p className="mt-8 max-w-md text-[15px] leading-7 text-white/60">Formare continuă, practică atentă și mii de ore de conversații care au cerut curiozitate, rigoare și multă umanitate.</p>
            <div className="mt-12 grid max-w-md grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/10">
              <div data-reveal="scale" className="experience-stat"><span>10+</span><small>ani de practică</small></div>
              <div data-reveal="scale" data-delay="1" className="experience-stat"><span>7k</span><small>ore de cabinet</small></div>
            </div>
          </div>

          <div className="experience-track">
            {[
              { year: '2014', label: 'Început', title: 'Psihologie clinică', text: 'Absolvirea studiilor de specialitate și primele experiențe de evaluare și consiliere psihologică.' },
              { year: '2017', label: 'Formare', title: 'Psihoterapie integrativă', text: 'Formare profesională aprofundată, practică supervizată și integrarea mai multor perspective terapeutice.' },
              { year: '2020', label: 'Cabinet', title: 'Practică individuală', text: 'Deschiderea cabinetului propriu și consolidarea lucrului individual cu adulți, în format fizic și online.' },
              { year: '2024 — azi', label: 'Evoluție', title: 'Formare continuă', text: 'Supervizare, dezvoltare profesională și specializare în anxietate, relații, atașament și tranziții de viață.' },
            ].map((item, index) => (
              <article key={item.year} data-reveal className="experience-entry group">
                <div className="experience-dot"><span>{String(index + 1).padStart(2, '0')}</span></div>
                <div className="experience-panel">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#cbb991]">{item.label}</span>
                    <span className="rounded-full border border-white/15 px-3 py-1.5 text-[10px] tracking-[0.14em] text-white/45">{item.year}</span>
                  </div>
                  <h3 className="mt-9 text-3xl font-normal tracking-[-0.04em] md:text-4xl">{item.title}</h3>
                  <p className="mt-5 max-w-xl text-sm leading-7 text-white/55">{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="programare" className="booking-section relative overflow-hidden bg-[#d9cbb0] px-5 py-24 md:px-10 md:py-32 lg:px-16 lg:py-40">
        <div className="mx-auto max-w-[1312px]">
          <div className="mb-12 flex flex-col justify-between gap-7 md:flex-row md:items-end">
            <div data-reveal="left"><p className="eyebrow">06 · Programare</p><h2 className="mt-7 max-w-3xl text-[clamp(3rem,5vw,5.8rem)] font-normal leading-[.95] tracking-[-.06em] text-[#173c35]">Începem simplu: <span className="font-serif italic text-[#775f39]">cu o conversație.</span></h2></div>
            <p data-reveal="right" className="max-w-sm border-l border-[#173c35]/20 pl-6 text-sm leading-7 text-[#60736d]">Nu trebuie să știi exact ce să spui. Spune doar că ai vrea să vorbim — restul îl descoperim împreună.</p>
          </div>
          <div data-reveal="scale" className="booking-card mx-auto grid overflow-hidden rounded-[2rem] bg-[#f8f4ec] shadow-[0_30px_90px_rgba(23,60,53,0.12)] lg:grid-cols-[0.92fr_1.08fr]">
          <div className="booking-aside relative overflow-hidden bg-[#173c35] p-8 text-[#f5f0e7] md:p-12 lg:p-16">
            <span className="booking-giant-number" aria-hidden="true">06</span>
            <MessageCircle size={35} strokeWidth={1.25} className="text-[#dbc9a7]" />
            <h2 className="mt-12 max-w-md text-[clamp(2.8rem,4.5vw,5rem)] font-normal leading-[0.96] tracking-[-0.05em]">Poate că acum este momentul.</h2>
            <p className="mt-7 max-w-sm text-[15px] leading-7 text-white/65">Completează câteva detalii, iar eu îți voi răspunde în maximum 24 de ore lucrătoare pentru a stabili discuția inițială.</p>
            <div className="mt-12 space-y-4 border-t border-white/15 pt-8 text-sm text-white/70">
              <p className="flex items-center gap-3"><Check size={15} className="text-[#dbc9a7]" /> Discuție inițială de 15 minute, gratuită</p>
              <p className="flex items-center gap-3"><Check size={15} className="text-[#dbc9a7]" /> Ședințe în cabinet sau online</p>
              <p className="flex items-center gap-3"><Check size={15} className="text-[#dbc9a7]" /> Confidențialitate deplină</p>
            </div>
          </div>
          <div className="p-8 md:p-12 lg:p-16">
            <BookingForm />
          </div>
        </div>
        </div>
      </section>

      <footer data-reveal className="relative overflow-hidden bg-[#102b27] px-5 pb-10 pt-16 text-[#f5f0e7] md:px-10 lg:px-16">
        <div className="mx-auto max-w-[1312px]">
          <div className="grid gap-12 border-b border-white/15 pb-14 md:grid-cols-[1.4fr_0.6fr_0.6fr]">
            <div data-reveal="left">
              <div className="flex items-center gap-3"><span className="grid size-11 place-items-center rounded-full border border-white/25 text-sm">L</span><span className="text-sm uppercase tracking-[0.2em]">Lumina</span></div>
              <p className="mt-6 max-w-sm text-sm leading-7 text-white/55">Cabinet individual de psihologie clinică și psihoterapie pentru adulți.</p>
            </div>
            <div data-reveal="up" data-delay="1">
              <p className="text-xs uppercase tracking-[0.16em] text-[#cbb991]">Contact</p>
              <a href="mailto:buna@lumina-psihologie.ro" className="mt-5 block text-sm text-white/70 hover:text-white">buna@lumina-psihologie.ro</a>
              <a href="tel:+40720000000" className="mt-3 block text-sm text-white/70 hover:text-white">+40 720 000 000</a>
            </div>
            <div data-reveal="up" data-delay="2">
              <p className="text-xs uppercase tracking-[0.16em] text-[#cbb991]">Locație</p>
              <p className="mt-5 text-sm leading-7 text-white/70">Str. Pictor Arthur Verona<br />București, Sector 1</p>
            </div>
          </div>
          <div className="flex flex-col gap-4 pt-8 text-[11px] leading-5 text-white/40 md:flex-row md:items-center md:justify-between">
            <p>© 2026 Lumina. Toate drepturile rezervate.</p>
            <p className="max-w-xl md:text-right">Acest site nu oferă servicii de urgență. Dacă ești în pericol imediat, apelează 112 sau mergi la cea mai apropiată unitate de primiri urgențe.</p>
          </div>
          <p className="footer-wordmark" aria-hidden="true">LUMINA</p>
        </div>
      </footer>
    </main>
  );
}
