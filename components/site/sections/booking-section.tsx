import { Check, MessageCircle } from 'lucide-react';
import { BookingForm } from '@/components/site/booking-form';

export function BookingSection() {
  return (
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
          <div className="p-8 md:p-12 lg:p-16"><BookingForm /></div>
        </div>
      </div>
    </section>
  );
}
