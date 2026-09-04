import { ArrowUpRight, Check, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BookingForm } from '@/components/site/booking-form';
import { siteConfig } from '@/content/site-content';

const assurances = [
  'Discuție inițială de 15 minute, gratuită',
  'Ședințe în cabinet sau online',
  'Confidențialitate deplină',
];

export function BookingSection() {
  return (
    <section id="programare" data-header-tone="clay" className="booking-section relative overflow-hidden bg-[#d9cbb0] px-5 py-24 md:px-10 md:py-32 lg:px-16 lg:py-40">
      <div className="mx-auto max-w-[1312px]">
        <div className="mb-12 flex flex-col justify-between gap-7 md:flex-row md:items-end">
          <div data-reveal="left">
            <p className="eyebrow">06 · Programare</p>
            <h2 className="mt-7 max-w-3xl text-[clamp(3rem,5vw,5.8rem)] font-normal leading-[.95] tracking-[-.06em] text-[#173c35]">Începem simplu: <span className="font-serif italic text-[#775f39]">cu o conversație.</span></h2>
          </div>
          <p data-reveal="right" className="max-w-sm border-l border-[#173c35]/25 pl-6 text-[15px] leading-7 text-[#3f524b]">Nu trebuie să știi exact ce să spui. Spune doar că ai vrea să vorbim — restul îl descoperim împreună.</p>
        </div>

        <div data-reveal="scale" className="booking-card mx-auto grid overflow-hidden rounded-[2rem] bg-[#f8f4ec] shadow-[0_30px_90px_rgba(23,60,53,0.12)] lg:grid-cols-[0.92fr_1.08fr]">
          <div className="booking-aside relative overflow-hidden bg-[#173c35] p-8 text-[#f5f0e7] md:p-12 lg:p-16">
            <span className="booking-giant-number" aria-hidden="true">06</span>
            <MessageCircle size={35} strokeWidth={1.25} className="text-[#dbc9a7]" aria-hidden="true" />
            <h3 className="mt-12 max-w-md text-[clamp(2.8rem,4.5vw,5rem)] font-normal leading-[0.96] tracking-[-0.05em]">Poate că acum este momentul.</h3>
            <p className="mt-7 max-w-sm text-[15px] leading-7 text-white/80">Completează câteva detalii, iar eu îți voi răspunde {siteConfig.responseTime} pentru a stabili discuția inițială.</p>

            <ul className="relative z-10 mt-12 space-y-4 border-t border-white/15 pt-8 text-sm text-white/82">
              {assurances.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <Check size={15} strokeWidth={1.8} className="shrink-0 text-[#dbc9a7]" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>

            {/* Datele cabinetului stau lângă formular: unii vizitatori preferă să
                sune sau să treacă pe la cabinet, nu să completeze câmpuri. */}
            <div className="booking-contact relative z-10">
              <p className="booking-contact-label">Sau ia legătura direct</p>
              <address>
                <a href={`tel:${siteConfig.phoneHref}`}>
                  <Phone size={15} strokeWidth={1.6} aria-hidden="true" />
                  <span>{siteConfig.phone}</span>
                </a>
                <a href={`mailto:${siteConfig.email}`}>
                  <Mail size={15} strokeWidth={1.6} aria-hidden="true" />
                  <span>{siteConfig.email}</span>
                </a>
                <a href={siteConfig.mapUrl} target="_blank" rel="noreferrer noopener">
                  <MapPin size={15} strokeWidth={1.6} aria-hidden="true" />
                  <span>
                    {siteConfig.address.join(', ')}
                    <ArrowUpRight size={13} strokeWidth={1.7} aria-hidden="true" className="ml-1 inline-block align-[-1px]" />
                    <span className="sr-only"> (se deschide harta într-o filă nouă)</span>
                  </span>
                </a>
                <p>
                  <Clock size={15} strokeWidth={1.6} aria-hidden="true" />
                  <span>{siteConfig.hours}</span>
                </p>
              </address>
            </div>
          </div>

          <div className="p-8 md:p-12 lg:p-16"><BookingForm /></div>
        </div>
      </div>
    </section>
  );
}
