import React, { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import { WHATSAPP_LINK } from '../constants';

// There is no message table in the backend, so the form hands the request over to the company's
// primary channel (WhatsApp) with the fields pre-filled instead of silently doing nothing.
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
  'block w-full rounded-lg border bg-white px-4 py-3 text-base text-gray-900 placeholder:text-gray-400 transition focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30';

const Field = ({ id, label, required, error, hint, children }: {
  id: keyof Fields; label: string; required?: boolean; error?: string; hint?: string; children: React.ReactNode;
}) => (
  <div>
    <label htmlFor={`contact-${id}`} className="block text-sm font-semibold text-gray-700 mb-2">
      {label} {required ? <span aria-hidden="true" className="text-red-600">*</span> : <span className="font-normal text-gray-500">(opcional)</span>}
    </label>
    {children}
    {hint && !error && <p id={`contact-${id}-hint`} className="mt-1.5 text-xs text-gray-500">{hint}</p>}
    {error && <p id={`contact-${id}-error`} className="mt-1.5 text-sm text-red-700" role="alert">{error}</p>}
  </div>
);

export const ContactForm = () => {
  const [values, setValues] = useState<Fields>({ name: '', phone: '', email: '', message: '' });
  const [touched, setTouched] = useState<Partial<Record<keyof Fields, boolean>>>({});
  const [sent, setSent] = useState(false);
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
    setSent(true);
  };

  const ariaFor = (k: keyof Fields, hint?: boolean) => ({
    'aria-invalid': err(k) ? true : undefined,
    'aria-describedby': err(k) ? `contact-${k}-error` : hint ? `contact-${k}-hint` : undefined,
  });
  const borderFor = (k: keyof Fields) => (err(k) ? 'border-red-500' : 'border-gray-300');

  return (
    <form onSubmit={onSubmit} noValidate aria-labelledby="contact-form-title" className="bg-gray-50 p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100">
      <h2 id="contact-form-title" className="text-xl font-bold mb-1 text-dark">Envíenos un mensaje</h2>
      <p className="text-sm text-gray-600 mb-6">Los campos con <span aria-hidden="true" className="text-red-600">*</span><span className="sr-only">asterisco</span> son obligatorios. Al enviar, se abrirá WhatsApp con su mensaje listo.</p>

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

      <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 font-bold text-white shadow-lg transition hover:bg-blue-800 active:scale-[0.99]">
        <Send size={18} aria-hidden="true" /> Enviar por WhatsApp
      </button>

      <p role="status" className="mt-4 text-sm text-green-800 min-h-[1.25rem]">
        {sent && (
          <span className="inline-flex items-center gap-2"><CheckCircle2 size={16} aria-hidden="true" /> Abrimos WhatsApp con su mensaje. Si no se abrió, habilite las ventanas emergentes e inténtelo de nuevo.</span>
        )}
      </p>
    </form>
  );
};
