'use client';

import { type SyntheticEvent, useEffect, useRef, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';

const fieldClass = 'h-12 w-full border-0 border-b border-[#d4cec2] bg-transparent px-0 text-base text-[#173c35] outline-none transition placeholder:text-[#7d8c86] focus:border-[#567a6f] focus:ring-0 sm:text-sm';
const labelClass = 'text-xs font-medium uppercase tracking-[0.12em] text-[#50655e]';

export function BookingForm() {
  const [sent, setSent] = useState(false);
  const confirmationRef = useRef<HTMLOutputElement>(null);

  useEffect(() => {
    if (sent) confirmationRef.current?.focus();
  }, [sent]);

  function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <output ref={confirmationRef} tabIndex={-1} className="flex min-h-[470px] flex-col justify-center outline-none" aria-live="polite">
        <span className="grid size-11 place-items-center rounded-full border border-[#567a6f]/40 text-[#567a6f]"><Check size={20} strokeWidth={1.6} aria-hidden="true" /></span>
        <p className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-[#687872]">Mesaj trimis</p>
        <h3 className="mt-4 text-4xl font-normal tracking-[-0.04em] text-[#173c35]">Îți mulțumesc pentru încredere.</h3>
        <p className="mt-5 max-w-md text-sm leading-7 text-[#65756f]">Am primit mesajul tău. Revin în maximum 24 de ore lucrătoare pentru a stabili o primă conversație.</p>
        <button type="button" className="mt-8 h-11 w-fit rounded-full border border-[#c8c1b5] px-5 text-sm transition hover:bg-[#ebe5da]" onClick={() => setSent(false)}>Trimite un alt mesaj</button>
      </output>
    );
  }

  return (
    <form onSubmit={handleSubmit} aria-describedby="formular-confidentialitate">
      <p data-reveal="clip" className="text-xs font-semibold uppercase tracking-[0.18em] text-[#687872]">Solicită o programare</p>
      <h3 data-reveal="up" className="mt-4 text-3xl font-normal tracking-[-0.04em] text-[#173c35]">Spune-mi cum te pot contacta.</h3>
      <fieldset className="mt-9 flex flex-col gap-5">
        <legend className="sr-only">Date de contact și preferințe pentru programare</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="flex flex-col gap-2"><span className={labelClass}>Nume <span aria-hidden="true" className="text-[#8a744a]">*</span><span className="sr-only"> obligatoriu</span></span><input id="name" name="name" required autoComplete="name" placeholder="Numele tău" className={fieldClass} /></label>
          <label className="flex flex-col gap-2"><span className={labelClass}>Telefon <span aria-hidden="true" className="text-[#8a744a]">*</span><span className="sr-only"> obligatoriu</span></span><input id="phone" name="phone" type="tel" required autoComplete="tel" inputMode="tel" placeholder="07xx xxx xxx" className={fieldClass} /></label>
        </div>
        <label className="flex flex-col gap-2"><span className={labelClass}>E-mail <span aria-hidden="true" className="text-[#8a744a]">*</span><span className="sr-only"> obligatoriu</span></span><input id="email" name="email" type="email" required autoComplete="email" inputMode="email" placeholder="nume@email.ro" className={fieldClass} /></label>
        <label className="flex flex-col gap-2"><span className={labelClass}>Preferință</span><select id="format" name="format" className={fieldClass} defaultValue=""><option value="" disabled>Alege formatul ședințelor</option><option value="cabinet">În cabinet</option><option value="online">Online</option><option value="nu-stiu">Nu sunt sigur(ă) încă</option></select></label>
        <label className="flex flex-col gap-2"><span className={labelClass}>Mesaj <span className="normal-case tracking-normal text-[#788780]">(opțional)</span></span><textarea id="message" name="message" placeholder="Poți spune pe scurt ce te aduce aici..." className={`${fieldClass} min-h-24 resize-y py-3`} /></label>
      </fieldset>
      <button data-reveal="scale" type="submit" className="mt-8 inline-flex h-13 w-full items-center justify-center gap-3 rounded-full bg-[#173c35] px-6 text-sm font-medium text-white transition hover:bg-[#245047] sm:w-auto">Trimite solicitarea <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" /></button>
      <p id="formular-confidentialitate" className="mt-5 text-xs leading-5 text-[#718079]">Datele sunt folosite exclusiv pentru a răspunde acestei solicitări de programare.</p>
    </form>
  );
}
