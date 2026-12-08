'use client';

import React, { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { WHATSAPP_LINK } from '../constants';

// El formulario entrega la solicitud por el canal principal de la empresa (WhatsApp, con los campos ya escritos)
// y, además, guarda una copia en la base de datos a través de /api/contact para que ningún contacto se pierda.
const WHATSAPP_BASE = WHATSAPP_LINK.split('?')[0];

type Fields = { name: string; phone: string; email: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const validate = (v: Fields): Errors => {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = 'Escriba su nombre.';
  if (v.phone.replace(/\D/g, '').length < 7) e.phone = 'Escriba un teléfono válido (mínimo 7 dígitos).';
  if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = 'Escriba un correo válido, por ejemplo nombre@empresa.com.';
  if (v.message.trim().length < 10) e.message = 'Cuéntenos brevemente qué necesita (mínimo 10 caracteres).';
  return e;
};

const field =
  'block w-full border-2 bg-white px-4 py-3 text-base text-ducto placeholder:text-acero/60 transition focus:border-frio focus:outline-none focus:ring-2 focus:ring-frio/30';

const Field = ({ id, label, required, error, hint, children }: {
  id: keyof Fields; label: string; required?: boolean; error?: string; hint?: string; children: React.ReactNode;
}) => (
  <div>
    <label htmlFor={`contact-${id}`} className="block text-sm font-semibold text-ducto mb-2">
      {label} {required ? <span aria-hidden="true" className="text-red-700">*</span> : <span className="font-normal text-acero">(opcional)</span>}
    </label>
    {children}
    {hint && !error && <p id={`contact-${id}-hint`} className="mt-1.5 text-xs text-acero">{hint}</p>}
    {error && <p id={`contact-${id}-error`} className="mt-1.5 text-sm text-red-700" role="alert">{error}</p>}
  </div>
);

export const ContactForm = () => {
  const [values, setValues] = useState<Fields>({ name: '', phone: '', email: '', message: '' });
  const [touched, setTouched] = useState<Partial<Record<keyof Fields, boolean>>>({});
  const [sent, setSent] = useState(false);
  const [website, setWebsite] = useState(''); // campo trampa para robots; las personas no lo ven
  const errors = validate(values);

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setValues(v => ({ ...v, [k]: e.target.value }));
  const blur = (k: keyof Fields) => () => setTouched(t => ({ ...t, [k]: true }));
  // Errors appear only after the user has left a field (or tried to submit), never while typing
  const err = (k: keyof Fields) => (touched[k] ? errors[k] : undefined);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (Object.keys(errors).length) {
      setTouched({ name: true, phone: true, email: true, message: true });
      const first = (['name', 'phone', 'email', 'message'] as const).find(k => errors[k]);
      if (first) document.getElementById(`contact-${first}`)?.focus();
      return;
    }
    const text = [
      'Hola, les escribo desde el sitio web de Didusa SRL.',
      `Nombre: ${values.name.trim()}`,
      `Teléfono: ${values.phone.trim()}`,
      ...(values.email ? [`Correo: ${values.email.trim()}`] : []),
      '',
      values.message.trim(),
    ].filter(line => line !== null).join('\n');
    window.open(`${WHATSAPP_BASE}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    // Copia en la base de datos. No bloquea ni interrumpe: si falla, la solicitud ya va por WhatsApp.
    fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...values, website, page: window.location.pathname }),
      keepalive: true,
    }).catch(() => {});
    setSent(true);
  };

  const ariaFor = (k: keyof Fields, hint?: boolean) => ({
    'aria-invalid': err(k) ? true : undefined,
    'aria-describedby': err(k) ? `contact-${k}-error` : hint ? `contact-${k}-hint` : undefined,
  });
  const borderFor = (k: keyof Fields) => (err(k) ? 'border-red-500' : 'border-chapa');

  return (
    <form onSubmit={onSubmit} noValidate aria-labelledby="contact-form-title" className="chamfer bg-galv p-6 md:p-10">
      <h2 id="contact-form-title" className="display mb-2 text-3xl" style={{ fontStretch: '112%' }}>Envíenos un mensaje</h2>
      <p className="text-sm text-acero mb-6">Los campos con <span aria-hidden="true" className="text-red-700">*</span><span className="sr-only">asterisco</span> son obligatorios. Al enviar, se abrirá WhatsApp con su mensaje listo y guardaremos sus datos para poder responderle. <Link href="/privacidad" className="font-semibold text-ducto underline underline-offset-2">Política de privacidad</Link>.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <Field id="name" label="Nombre" required error={err('name')}>
          <input id="contact-name" name="name" type="text" autoComplete="name" required value={values.name}
            onChange={set('name')} onBlur={blur('name')} {...ariaFor('name')} className={`${field} ${borderFor('name')}`} />
        </Field>
        <Field id="phone" label="Teléfono" required error={err('phone')}>
          <input id="contact-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required value={values.phone}
            onChange={set('phone')} onBlur={blur('phone')} {...ariaFor('phone')} className={`${field} ${borderFor('phone')}`} />
        </Field>
      </div>
      <div className="mb-6">
        <Field id="email" label="Correo electrónico" error={err('email')}>
          <input id="contact-email" name="email" type="email" inputMode="email" autoComplete="email" value={values.email}
            onChange={set('email')} onBlur={blur('email')} {...ariaFor('email')} className={`${field} ${borderFor('email')}`} />
        </Field>
      </div>
      <div className="mb-6">
        <Field id="message" label="Mensaje" required error={err('message')} hint="Tipo de proyecto, ubicación y fechas aproximadas nos ayudan a responder más rápido.">
          <textarea id="contact-message" name="message" rows={5} required value={values.message}
            onChange={set('message')} onBlur={blur('message')} {...ariaFor('message', true)} className={`${field} ${borderFor('message')} resize-y`} />
        </Field>
      </div>

      {/* Campo trampa: oculto para personas y lectores de pantalla; los robots suelen rellenarlo */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="contact-website">No rellene este campo</label>
        <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </div>

      <button type="submit" className="btn btn-azul w-full justify-center">
        <Send size={18} aria-hidden="true" /> Enviar por WhatsApp
      </button>

      <p role="status" className="mt-4 text-sm text-ducto min-h-[1.25rem]">
        {sent && (
          <span className="inline-flex items-center gap-2"><CheckCircle2 size={16} aria-hidden="true" /> Abrimos WhatsApp con su mensaje. Si no se abrió, habilite las ventanas emergentes e inténtelo de nuevo.</span>
        )}
      </p>
    </form>
  );
};
