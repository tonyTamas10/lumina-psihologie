import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  HeartHandshake,
  Leaf,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { BookingForm } from './booking-form';
import { ScrollMotion } from './scroll-motion';

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <ScrollMotion />
      <header className="absolute inset-x-0 top-0 z-20">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-6 md:px-10 lg:px-16">
          <a href="#acasa" className="group flex items-center gap-3" aria-label="Lumina Psihologie — Acasă">
            <span className="grid size-10 place-items-center rounded-full border border-white/25 bg-white/10 text-sm text-white backdrop-blur-md transition group-hover:bg-white/20">L</span>
            <span className="text-[13px] font-medium uppercase tracking-[0.2em] text-white">Lumina</span>
          </a>
          <nav className="hidden items-center gap-8 md:flex" aria-label="Navigație principală">
            <a href="#abordare" className="nav-link">Abordare</a>
            <a href="#servicii" className="nav-link">Servicii</a>
            <a href="#despre" className="nav-link">Despre mine</a>
            <a href="#experienta" className="nav-link">Experiență</a>
          </nav>
          <a href="#programare" className="inline-flex items-center gap-2 rounded-full bg-[#f3eee5] px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#173c35] transition hover:bg-white">
            <span className="hidden sm:inline">Programează o discuție</span><span className="sm:hidden">Programare</span>
            <ArrowUpRight size={15} strokeWidth={1.7} />
          </a>
        </div>
      </header>

      <section id="acasa" className="relative min-h-[820px] bg-[#173c35] lg:min-h-screen">
        <div className="absolute inset-0 lg:left-[48%]">
          <img src="/cabinet-lumina.png" alt="Interior cald și luminos al cabinetului de psihologie Lumina" className="h-full w-full object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#102f2b]/50 via-[#102f2b]/10 to-[#102f2b]/80 lg:bg-gradient-to-r lg:from-[#173c35] lg:via-[#173c35]/10 lg:to-transparent" />
        </div>
        <div className="relative z-10 mx-auto flex min-h-[820px] max-w-[1440px] items-end px-5 pb-12 pt-32 md:px-10 lg:min-h-screen lg:items-center lg:px-16 lg:pb-16">
          <div className="max-w-[760px] pb-10 lg:pb-0">
            <div className="mb-7 flex items-center gap-3 reveal" style={{ animationDelay: '100ms' }}>
              <span className="h-px w-8 bg-[#c8aa73]" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#dbc9a7]">Psihoterapie pentru adulți · București & online</p>
            </div>
            <h1 className="reveal font-heading text-[clamp(3.8rem,7vw,7.3rem)] font-normal leading-[0.88] tracking-[-0.06em] text-[#f5f0e7]" style={{ animationDelay: '180ms' }}>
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
        <div className="absolute bottom-0 right-0 z-10 hidden w-[52%] items-end justify-between px-12 pb-9 text-white lg:flex">
          <p className="max-w-[180px] text-[10px] uppercase leading-5 tracking-[0.18em] text-white/65">Cabinet individual de psihologie clinică și psihoterapie</p>
          <p className="text-[11px] tracking-[0.14em] text-white/70">BUCUREȘTI · 2026</p>
        </div>
      </section>

      <section id="abordare" data-reveal className="relative bg-[#f3efe7] px-5 py-24 md:px-10 md:py-32 lg:px-16 lg:py-40">
        <div className="mx-auto grid max-w-[1312px] gap-14 lg:grid-cols-[0.72fr_1.28fr] lg:gap-24">
          <div>
            <p className="eyebrow">01 · Abordare</p>
            <div className="mt-10 hidden size-24 place-items-center rounded-full border border-[#173c35]/15 text-[#173c35] lg:grid">
              <Leaf size={31} strokeWidth={1.2} />
            </div>
          </div>
          <div>
            <h2 className="section-title max-w-4xl">
              Nu trebuie să fii „bine” înainte să intri pe ușă.
            </h2>
            <div className="mt-10 grid gap-8 border-t border-[#173c35]/15 pt-8 md:grid-cols-2 md:gap-12">
              <p className="text-lg leading-8 text-[#294c44]">
                Terapia este un proces colaborativ, construit în ritmul tău. Împreună, facem loc pentru ceea ce a fost prea greu de purtat singur.
              </p>
              <p className="text-[15px] leading-7 text-[#60736d]">
                Lucrez integrativ, cu blândețe și claritate, îmbinând înțelegerea emoțională cu instrumente practice. Fără judecată. Fără rețete universale. Cu respect pentru povestea ta.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="servicii" data-reveal className="bg-[#e3ddd1] px-5 py-24 md:px-10 md:py-32 lg:px-16 lg:py-40">
        <div className="mx-auto max-w-[1312px]">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">02 · Cum te pot ajuta</p>
              <h2 className="section-title mt-8 max-w-3xl">Spațiu pentru lucrurile care contează.</h2>
            </div>
            <p className="max-w-sm text-[15px] leading-7 text-[#60736d]">Fiecare proces terapeutic este diferit. Acestea sunt doar câteva dintre temele cu care putem începe.</p>
          </div>
          <div className="mt-16 grid border-y border-[#173c35]/15 md:grid-cols-3">
            {[
              { number: '01', icon: Sparkles, title: 'Anxietate & copleșire', text: 'Când mintea nu se mai oprește, corpul rămâne în alertă, iar liniștea pare tot mai departe.' },
              { number: '02', icon: HeartHandshake, title: 'Relații & atașament', text: 'Pentru tipare care se repetă, granițe greu de pus și nevoia de conexiuni mai sigure.' },
              { number: '03', icon: Leaf, title: 'Schimbare & identitate', text: 'În perioade de tranziție, pierdere, epuizare sau când simți că te-ai îndepărtat de tine.' },
            ].map((service) => (
              <article key={service.number} data-reveal className="service-card group border-[#173c35]/15 py-9 md:px-8 md:first:pl-0 md:last:pr-0">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-[0.16em] text-[#6f7f79]">{service.number}</span>
                  <service.icon className="text-[#876f45] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110" size={27} strokeWidth={1.25} />
                </div>
                <h3 className="mt-20 max-w-[250px] text-3xl font-normal leading-tight tracking-[-0.04em] text-[#173c35]">{service.title}</h3>
                <p className="mt-6 max-w-[310px] text-sm leading-7 text-[#61716c]">{service.text}</p>
                <a href="#programare" className="mt-10 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#173c35]">Explorează <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" /></a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section data-reveal className="bg-[#173c35] px-5 py-24 text-[#f5f0e7] md:px-10 md:py-32 lg:px-16 lg:py-40">
        <div className="mx-auto max-w-[1312px]">
          <div className="grid gap-16 lg:grid-cols-[1fr_1.15fr] lg:gap-28">
            <div>
              <p className="eyebrow text-[#cbb991] before:bg-[#cbb991]">03 · Procesul</p>
              <h2 className="mt-8 max-w-xl text-[clamp(3rem,5vw,5.5rem)] font-normal leading-[0.95] tracking-[-0.055em]">Schimbarea începe cu un pas care se simte posibil.</h2>
              <p className="mt-8 max-w-md text-base leading-8 text-[#dbe7e2]/65">Nu ai nevoie de un plan perfect. Doar de suficientă curiozitate cât să începem.</p>
            </div>
            <ol className="divide-y divide-white/15 border-t border-white/15">
              {[
                ['01', 'Ne auzim', 'O discuție de 15 minute, fără cost, ca să vedem dacă simți că putem lucra bine împreună.'],
                ['02', 'Ne cunoaștem', 'Primele ședințe sunt despre contextul tău, nevoile tale și ce ai vrea să se schimbe.'],
                ['03', 'Construim împreună', 'Stabilim un ritm și o direcție care au sens pentru tine, cu evaluări sincere pe parcurs.'],
              ].map(([n, title, text]) => (
                <li key={n} data-reveal className="grid grid-cols-[42px_1fr] gap-4 py-8 md:grid-cols-[72px_0.7fr_1.3fr] md:gap-8">
                  <span className="text-xs tracking-[0.16em] text-[#cbb991]">{n}</span>
                  <h3 className="text-xl tracking-[-0.02em]">{title}</h3>
                  <p className="col-start-2 text-sm leading-7 text-white/60 md:col-start-auto">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="despre" data-reveal className="bg-[#f3efe7] px-5 py-24 md:px-10 md:py-32 lg:px-16 lg:py-40">
        <div className="mx-auto grid max-w-[1312px] gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <div className="relative min-h-[520px] overflow-hidden rounded-t-[11rem] bg-[#d2cbbb]">
            <div className="absolute inset-6 rounded-t-[9.5rem] border border-[#173c35]/15" />
            <div className="absolute inset-x-10 bottom-10 top-24 flex flex-col items-center justify-center text-center">
              <div className="grid size-24 place-items-center rounded-full bg-[#173c35] text-4xl font-serif italic text-[#dbc9a7]">A</div>
              <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-[#173c35]">Ana Ionescu</p>
              <p className="mt-3 max-w-[250px] text-sm leading-6 text-[#5b6d66]">Psiholog clinician · Psihoterapeut integrativ</p>
              <div className="mt-12 flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-[#66766f]">
                <Check size={14} /> Colegiul Psihologilor din România
              </div>
            </div>
          </div>
          <div className="lg:pt-12">
            <p className="eyebrow">04 · Despre mine</p>
            <h2 className="section-title mt-8">Prezență caldă. Curiozitate reală. Onestitate.</h2>
            <p className="mt-9 max-w-xl text-lg leading-8 text-[#294c44]">Cred că terapia funcționează atunci când te simți văzut, nu analizat. Când poți fi sincer fără să te temi că ești „prea mult” sau „nu suficient”.</p>
            <p className="mt-6 max-w-xl text-[15px] leading-7 text-[#61716c]">În cabinet, îți ofer o relație terapeutică sigură și un cadru clar. Mă interesează nu doar ce ți s-a întâmplat, ci și felul unic în care ai învățat să supraviețuiești — și ce ai nevoie acum pentru a trăi mai liber.</p>
            <div className="mt-10 grid gap-4 border-t border-[#173c35]/15 pt-8 sm:grid-cols-2">
              <p className="text-xs uppercase leading-6 tracking-[0.14em] text-[#66766f]">Formare în psihoterapie integrativă</p>
              <p className="text-xs uppercase leading-6 tracking-[0.14em] text-[#66766f]">Experiență în lucru individual cu adulți</p>
            </div>
          </div>
        </div>
      </section>

      <section id="experienta" className="relative overflow-hidden bg-[#102b27] px-5 py-24 text-[#f5f0e7] md:px-10 md:py-32 lg:px-16 lg:py-40">
        <div className="pointer-events-none absolute -right-48 top-12 size-[520px] rounded-full border border-[#d6c39d]/10" />
        <div className="pointer-events-none absolute -right-24 top-36 size-[330px] rounded-full border border-[#d6c39d]/10" />
        <div className="mx-auto grid max-w-[1312px] gap-20 lg:grid-cols-[0.78fr_1.22fr] lg:gap-28">
          <div className="lg:sticky lg:top-24 lg:h-fit" data-reveal>
            <p className="eyebrow text-[#cbb991] before:bg-[#cbb991]">05 · Experiență</p>
            <h2 className="mt-8 max-w-xl text-[clamp(3rem,5.6vw,6.2rem)] font-normal leading-[0.92] tracking-[-0.06em]">Un parcurs construit prin prezență.</h2>
            <p className="mt-8 max-w-md text-[15px] leading-7 text-white/60">Formare continuă, practică atentă și mii de ore de conversații care au cerut curiozitate, rigoare și multă umanitate.</p>
            <div className="mt-12 grid max-w-md grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/10">
              <div className="bg-[#173c35] p-6"><span className="block text-4xl font-light tracking-[-0.05em] text-[#dbc9a7]">10+</span><span className="mt-2 block text-[10px] uppercase tracking-[0.16em] text-white/45">ani de practică</span></div>
              <div className="bg-[#173c35] p-6"><span className="block text-4xl font-light tracking-[-0.05em] text-[#dbc9a7]">7k</span><span className="mt-2 block text-[10px] uppercase tracking-[0.16em] text-white/45">ore de cabinet</span></div>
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

      <section id="programare" data-reveal className="bg-[#d9cbb0] px-5 py-24 md:px-10 md:py-32 lg:px-16 lg:py-40">
        <div className="mx-auto grid max-w-[1312px] overflow-hidden rounded-[2rem] bg-[#f8f4ec] shadow-[0_30px_90px_rgba(23,60,53,0.12)] lg:grid-cols-[0.92fr_1.08fr]">
          <div className="bg-[#173c35] p-8 text-[#f5f0e7] md:p-12 lg:p-16">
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
      </section>

      <footer data-reveal className="bg-[#102b27] px-5 pb-10 pt-16 text-[#f5f0e7] md:px-10 lg:px-16">
        <div className="mx-auto max-w-[1312px]">
          <div className="grid gap-12 border-b border-white/15 pb-14 md:grid-cols-[1.4fr_0.6fr_0.6fr]">
            <div>
              <div className="flex items-center gap-3"><span className="grid size-11 place-items-center rounded-full border border-white/25 text-sm">L</span><span className="text-sm uppercase tracking-[0.2em]">Lumina</span></div>
              <p className="mt-6 max-w-sm text-sm leading-7 text-white/55">Cabinet individual de psihologie clinică și psihoterapie pentru adulți.</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#cbb991]">Contact</p>
              <a href="mailto:buna@lumina-psihologie.ro" className="mt-5 block text-sm text-white/70 hover:text-white">buna@lumina-psihologie.ro</a>
              <a href="tel:+40720000000" className="mt-3 block text-sm text-white/70 hover:text-white">+40 720 000 000</a>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#cbb991]">Locație</p>
              <p className="mt-5 text-sm leading-7 text-white/70">Str. Pictor Arthur Verona<br />București, Sector 1</p>
            </div>
          </div>
          <div className="flex flex-col gap-4 pt-8 text-[11px] leading-5 text-white/40 md:flex-row md:items-center md:justify-between">
            <p>© 2026 Lumina. Toate drepturile rezervate.</p>
            <p className="max-w-xl md:text-right">Acest site nu oferă servicii de urgență. Dacă ești în pericol imediat, apelează 112 sau mergi la cea mai apropiată unitate de primiri urgențe.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
