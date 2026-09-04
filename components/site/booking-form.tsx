'use client';

import { type SyntheticEvent, useEffect, useId, useRef, useState } from 'react';
import { ArrowRight, Check, Mail } from 'lucide-react';
import { siteConfig } from '@/content/site-content';

const fieldClass = 'h-12 w-full border-0 border-b border-[#d4cec2] bg-transparent px-0 text-base text-[#173c35] outline-none transition placeholder:text-[#71827b] focus:border-[#567a6f] focus:ring-0 aria-[invalid=true]:border-[#8c3f2f]';
const labelClass = 'text-xs font-semibold uppercase tracking-[0.12em] text-[#4a5f58]';

type Status = 'idle' | 'sending' | 'sent' | 'handoff' | 'error';
type FieldName = 'name' | 'phone' | 'email' | 'consent';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// FormData poate returna și File; câmpurile formularului sunt text, dar tipul
// trebuie îngustat explicit înainte de a fi folosit ca șir.
function text(data: FormData, name: string) {
  const value = data.get(name);
  return typeof value === 'string' ? value.trim() : '';
}

function validate(data: FormData): Partial<Record<FieldName, string>> {
  const errors: Partial<Record<FieldName, string>> = {};
  const name = text(data, 'name');
  const phone = text(data, 'phone');
  const email = text(data, 'email');

  if (name.length < 2) errors.name = 'Te rog scrie numele cu care să mă adresez.';
  if (phone.replace(/\D/g, '').length < 9) errors.phone = 'Te rog verifică numărul de telefon.';
  if (!emailPattern.test(email)) errors.email = 'Te rog verifică adresa de e-mail.';
  if (!data.get('consent')) errors.consent = 'Am nevoie de acordul tău ca să pot răspunde.';

  return errors;
}

export function BookingForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const formRef = useRef<HTMLFormElement>(null);
  const confirmationRef = useRef<HTMLElement>(null);
  const fieldId = useId();

  useEffect(() => {
    if (status === 'sent' || status === 'handoff') confirmationRef.current?.focus();
  }, [status]);

  const describedBy = (field: FieldName) => (errors[field] ? `${fieldId}-${field}-error` : undefined);

  async function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    // Câmp-capcană pentru roboți: oamenii nu îl văd, deci nu îl completează.
    if (text(data, 'company')) return;

    const nextErrors = validate(data);
    setErrors(nextErrors);

    const firstInvalid = (['name', 'phone', 'email', 'consent'] as const).find((field) => nextErrors[field]);
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    if (!siteConfig.contactEndpoint) {
      // Fără endpoint configurat, singurul canal onest este clientul de e-mail al
      // vizitatorului — deci nu anunțăm niciodată „trimis”, ci doar predarea mesajului.
      const lines = [
        `Nume: ${text(data, 'name')}`,
        `Telefon: ${text(data, 'phone')}`,
        `E-mail: ${text(data, 'email')}`,
        `Preferință: ${text(data, 'format') || 'nespecificat'}`,
        '',
        text(data, 'message') || '(fără mesaj)',
      ];
      const href = `mailto:${siteConfig.email}?subject=${encodeURIComponent('Solicitare programare')}&body=${encodeURIComponent(lines.join('\n'))}`;
      window.location.href = href;
      setStatus('handoff');
      return;
    }

    setStatus('sending');
    try {
      const response = await fetch(siteConfig.contactEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(Object.fromEntries(data)),
      });
      if (!response.ok) throw new Error(String(response.status));
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'sent' || status === 'handoff') {
    const handoff = status === 'handoff';
    return (
      <section ref={confirmationRef} tabIndex={-1} className="flex min-h-[470px] flex-col justify-center outline-none" aria-labelledby={`${fieldId}-confirmare`}>
        <span className="grid size-11 place-items-center rounded-full border border-[#567a6f]/40 text-[#567a6f]">
          {handoff ? <Mail size={20} strokeWidth={1.6} aria-hidden="true" /> : <Check size={20} strokeWidth={1.6} aria-hidden="true" />}
        </span>
        <p className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-[#5b6b65]">{handoff ? 'Aproape gata' : 'Mesaj trimis'}</p>
        <h3 id={`${fieldId}-confirmare`} className="mt-4 text-4xl font-normal tracking-[-0.04em] text-[#173c35]">
          {handoff ? 'Am pregătit mesajul.' : 'Îți mulțumesc pentru încredere.'}
        </h3>
        <p className="mt-5 max-w-md text-[15px] leading-7 text-[#55655f]">
          {handoff
            ? 'S-a deschis aplicația ta de e-mail cu datele completate. Trimite mesajul de acolo și îți răspund ' + siteConfig.responseTime + '.'
            : 'Am primit mesajul tău. Revin ' + siteConfig.responseTime + ' pentru a stabili o primă conversație.'}
        </p>
        {handoff && (
          <p className="mt-4 max-w-md text-[15px] leading-7 text-[#55655f]">
            Dacă nu s-a deschis nimic, scrie-mi direct la{' '}
            <a className="font-medium text-[#173c35] underline decoration-[#a98c58] underline-offset-4 hover:decoration-2" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>{' '}
            sau sună la{' '}
            <a className="font-medium text-[#173c35] underline decoration-[#a98c58] underline-offset-4 hover:decoration-2" href={`tel:${siteConfig.phoneHref}`}>{siteConfig.phone}</a>.
          </p>
        )}
        <button type="button" className="mt-8 h-11 w-fit rounded-full border border-[#c8c1b5] px-5 text-sm transition hover:bg-[#ebe5da]" onClick={() => setStatus('idle')}>
          Scrie un alt mesaj
        </button>
      </section>
    );
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate aria-describedby={`${fieldId}-confidentialitate`}>
      <p data-reveal="clip" className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5b6b65]">Solicită o programare</p>
      <h3 data-reveal="up" className="mt-4 text-3xl font-normal tracking-[-0.04em] text-[#173c35]">Spune-mi cum te pot contacta.</h3>

      <fieldset className="mt-9 flex flex-col gap-5">
        <legend className="sr-only">Date de contact și preferințe pentru programare</legend>

        <p aria-hidden="true" className="absolute left-[-9999px]">
          <label htmlFor={`${fieldId}-company`}>Nu completa acest câmp</label>
          <input id={`${fieldId}-company`} name="company" type="text" tabIndex={-1} autoComplete="off" />
        </p>

        <div className="grid gap-5 sm:grid-cols-2">
          <label className="flex flex-col gap-2">
            <span className={labelClass}>Nume <span aria-hidden="true" className="text-[#8a744a]">*</span><span className="sr-only"> obligatoriu</span></span>
            <input name="name" required autoComplete="name" placeholder="Numele tău" className={fieldClass} aria-invalid={Boolean(errors.name)} aria-describedby={describedBy('name')} />
            {errors.name && <span id={`${fieldId}-name-error`} className="form-error">{errors.name}</span>}
          </label>
          <label className="flex flex-col gap-2">
            <span className={labelClass}>Telefon <span aria-hidden="true" className="text-[#8a744a]">*</span><span className="sr-only"> obligatoriu</span></span>
            <input name="phone" type="tel" required autoComplete="tel" inputMode="tel" placeholder="07xx xxx xxx" className={fieldClass} aria-invalid={Boolean(errors.phone)} aria-describedby={describedBy('phone')} />
            {errors.phone && <span id={`${fieldId}-phone-error`} className="form-error">{errors.phone}</span>}
          </label>
        </div>

        <label className="flex flex-col gap-2">
          <span className={labelClass}>E-mail <span aria-hidden="true" className="text-[#8a744a]">*</span><span className="sr-only"> obligatoriu</span></span>
          <input name="email" type="email" required autoComplete="email" inputMode="email" placeholder="nume@email.ro" className={fieldClass} aria-invalid={Boolean(errors.email)} aria-describedby={describedBy('email')} />
          {errors.email && <span id={`${fieldId}-email-error`} className="form-error">{errors.email}</span>}
        </label>

        <label className="flex flex-col gap-2">
          <span className={labelClass}>Preferință</span>
          <select name="format" className={fieldClass} defaultValue="">
            <option value="" disabled>Alege formatul ședințelor</option>
            <option value="cabinet">În cabinet</option>
            <option value="online">Online</option>
            <option value="nu-stiu">Nu sunt sigur(ă) încă</option>
          </select>
        </label>

        <label className="flex flex-col gap-2">
          <span className={labelClass}>Mesaj <span className="font-medium normal-case tracking-normal text-[#6b7a74]">(opțional)</span></span>
          <textarea name="message" maxLength={2000} placeholder="Poți spune pe scurt ce te aduce aici..." className={`${fieldClass} min-h-24 resize-y py-3`} />
        </label>

        <label className="form-consent">
          <input name="consent" type="checkbox" aria-invalid={Boolean(errors.consent)} aria-describedby={describedBy('consent')} />
          <span>
            Sunt de acord ca datele de mai sus să fie folosite pentru a-mi răspunde la această solicitare.
            {errors.consent && <span id={`${fieldId}-consent-error`} className="form-error mt-2 block">{errors.consent}</span>}
          </span>
        </label>
      </fieldset>

      <button data-reveal="scale" type="submit" disabled={status === 'sending'} className="mt-8 inline-flex h-13 w-full items-center justify-center gap-3 rounded-full bg-[#173c35] px-6 text-sm font-medium text-white transition hover:bg-[#245047] disabled:cursor-progress disabled:opacity-70 sm:w-auto">
        {status === 'sending' ? 'Se trimite…' : 'Trimite solicitarea'}
        {status !== 'sending' && <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />}
      </button>

      <p aria-live="polite" className="sr-only">{status === 'sending' ? 'Se trimite solicitarea.' : ''}</p>

      {status === 'error' && (
        <p role="alert" className="form-error mt-5 max-w-md leading-6">
          Nu am reușit să trimit solicitarea. Te rog încearcă din nou sau scrie-mi direct la{' '}
          <a className="underline underline-offset-4" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
        </p>
      )}

      <p id={`${fieldId}-confidentialitate`} className="mt-5 max-w-md text-[13px] leading-6 text-[#5f6f69]">
        Datele sunt folosite exclusiv pentru a răspunde acestei solicitări de programare și nu sunt transmise mai departe.
      </p>
    </form>
  );
}
