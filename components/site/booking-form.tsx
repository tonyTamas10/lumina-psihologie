'use client';

import { type SyntheticEvent, useState } from 'react';

const fieldClass = 'h-12 w-full border-0 border-b border-[#d4cec2] bg-transparent px-0 text-sm text-[#173c35] outline-none transition placeholder:text-[#8c9893] focus:border-[#567a6f] focus:ring-0';
const labelClass = 'text-xs font-medium uppercase tracking-[0.12em] text-[#50655e]';

export function BookingForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <output className="flex min-h-[470px] flex-col justify-center" aria-live="polite">
        <span className="grid size-11 place-items-center rounded-full border border-[#567a6f]/40 text-xl text-[#567a6f]">✓</span>
        <p className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-[#687872]">Mesaj trimis</p>
        <h3 className="mt-4 text-4xl font-normal tracking-[-0.04em] text-[#173c35]">Îți mulțumesc pentru încredere.</h3>
        <p className="mt-5 max-w-md text-sm leading-7 text-[#65756f]">Am primit mesajul tău. Revin în maximum 24 de ore lucrătoare pentru a stabili o primă conversație.</p>
        <button type="button" className="mt-8 h-11 w-fit rounded-full border border-[#c8c1b5] px-5 text-sm transition hover:bg-[#ebe5da]" onClick={() => setSent(false)}>Trimite un alt mesaj</button>
      </output>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <p data-reveal="clip" className="text-xs font-semibold uppercase tracking-[0.18em] text-[#687872]">Solicită o programare</p>
      <h3 data-reveal="up" className="mt-4 text-3xl font-normal tracking-[-0.04em] text-[#173c35]">Spune-mi cum te pot contacta.</h3>
      <div className="mt-9 flex flex-col gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <label data-reveal="up" className="flex flex-col gap-2"><span className={labelClass}>Nume</span><input id="name" name="name" required autoComplete="name" placeholder="Numele tău" className={fieldClass} /></label>
          <label data-reveal="up" data-delay="1" className="flex flex-col gap-2"><span className={labelClass}>Telefon</span><input id="phone" name="phone" type="tel" required autoComplete="tel" placeholder="07xx xxx xxx" className={fieldClass} /></label>
        </div>
        <label data-reveal="up" className="flex flex-col gap-2"><span className={labelClass}>E-mail</span><input id="email" name="email" type="email" required autoComplete="email" placeholder="nume@email.ro" className={fieldClass} /></label>
        <label data-reveal="up" data-delay="1" className="flex flex-col gap-2"><span className={labelClass}>Preferință</span><select id="format" name="format" className={fieldClass} defaultValue=""><option value="" disabled>Alege formatul ședințelor</option><option value="cabinet">În cabinet, București</option><option value="online">Online</option><option value="nu-stiu">Nu sunt sigur(ă) încă</option></select></label>
        <label data-reveal="up" data-delay="2" className="flex flex-col gap-2"><span className={labelClass}>Mesaj <span className="normal-case tracking-normal text-[#84918c]">(opțional)</span></span><textarea id="message" name="message" placeholder="Poți spune pe scurt ce te aduce aici..." className={`${fieldClass} min-h-24 resize-none py-3`} /></label>
      </div>
      <button data-reveal="scale" type="submit" className="mt-8 inline-flex h-13 w-full items-center justify-center gap-3 rounded-full bg-[#173c35] px-6 text-sm font-medium text-white transition hover:bg-[#245047] sm:w-auto">Trimite solicitarea <span aria-hidden="true">→</span></button>
      <p className="mt-5 text-xs leading-5 text-[#84918c]">Prin trimiterea formularului, ești de acord să fii contactat(ă) în legătură cu solicitarea ta.</p>
    </form>
  );
}
