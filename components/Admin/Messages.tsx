'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { RefreshCw, Trash2, Check, Phone, Mail } from 'lucide-react';
import { supabase } from '../../supabaseClient';

interface ContactMessage {
  id: number;
  created_at: string;
  site: string;
  name: string;
  phone: string;
  email: string | null;
  message: string;
  page: string | null;
  handled: boolean;
}

const SITE_LABEL: Record<string, string> = { srl: 'didusasrl.com', jamaica: 'didusajamaica.com' };

/** Solicitudes recibidas por el formulario de contacto de las dos webs. */
export const MessagesViewer = () => {
  const [rows, setRows] = useState<ContactMessage[]>([]);
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading');

  const load = useCallback(async () => {
    setState('loading');
    const { data, error } = await supabase.from('contact_messages').select('*').order('created_at', { ascending: false }).limit(200);
    if (error) { setState('error'); return; }
    setRows((data as ContactMessage[]) ?? []);
    setState('ready');
  }, []);

  useEffect(() => { load(); }, [load]);

  const toggle = async (m: ContactMessage) => {
    const { error } = await supabase.from('contact_messages').update({ handled: !m.handled }).eq('id', m.id);
    if (!error) setRows((r) => r.map((x) => (x.id === m.id ? { ...x, handled: !m.handled } : x)));
  };

  const remove = async (m: ContactMessage) => {
    if (!window.confirm(`¿Borrar el mensaje de ${m.name}? No se puede deshacer.`)) return;
    const { error } = await supabase.from('contact_messages').delete().eq('id', m.id);
    if (!error) setRows((r) => r.filter((x) => x.id !== m.id));
  };

  const pending = rows.filter((r) => !r.handled).length;

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Mensajes de contacto</h2>
          <p className="text-sm text-gray-500">
            {state === 'ready' ? `${rows.length} recibidos, ${pending} sin atender.` : 'Solicitudes enviadas desde el formulario de las dos webs.'}
          </p>
        </div>
        <button onClick={load} className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">
          <RefreshCw size={16} /> Actualizar
        </button>
      </div>

      {state === 'loading' && <p className="text-gray-500">Cargando mensajes…</p>}

      {state === 'error' && (
        <div className="rounded-lg border border-amber-300 bg-amber-50 p-5 text-sm text-amber-900">
          <p className="font-bold">No se pudieron leer los mensajes.</p>
          <p className="mt-1">
            Lo más probable es que falte crear la tabla. En Supabase abra <strong>SQL Editor</strong>, pegue el contenido del archivo{' '}
            <code>db_contact_messages.sql</code> del repositorio y pulse <strong>Run</strong>. Después vuelva aquí y pulse «Actualizar».
          </p>
        </div>
      )}

      {state === 'ready' && rows.length === 0 && (
        <p className="rounded-lg bg-white p-6 text-gray-600 shadow-sm">Aún no hay mensajes. Cuando alguien envíe el formulario de contacto, aparecerá aquí.</p>
      )}

      {state === 'ready' && rows.length > 0 && (
        <ul className="space-y-4">
          {rows.map((m) => (
            <li key={m.id} className={`rounded-lg border bg-white p-5 shadow-sm ${m.handled ? 'border-gray-200 opacity-70' : 'border-blue-200'}`}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-lg font-bold text-gray-900">{m.name}</p>
                  <p className="text-xs text-gray-500">
                    {new Date(m.created_at).toLocaleString('es-DO', { dateStyle: 'medium', timeStyle: 'short' })} · {SITE_LABEL[m.site] ?? m.site}{m.page ? ` · ${m.page}` : ''}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => toggle(m)} className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold ${m.handled ? 'bg-gray-100 text-gray-600 hover:bg-gray-200' : 'bg-green-600 text-white hover:bg-green-700'}`}>
                    <Check size={14} /> {m.handled ? 'Marcar pendiente' : 'Marcar atendido'}
                  </button>
                  <button onClick={() => remove(m)} aria-label={`Borrar mensaje de ${m.name}`} className="rounded-md bg-red-50 px-2.5 py-1.5 text-red-700 hover:bg-red-100">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
              <p className="mt-3 whitespace-pre-wrap text-gray-800">{m.message}</p>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
                <a href={`tel:${m.phone.replace(/[^\d+]/g, '')}`} className="flex items-center gap-1.5 text-blue-700 hover:underline"><Phone size={14} /> {m.phone}</a>
                {m.email && <a href={`mailto:${m.email}`} className="flex items-center gap-1.5 text-blue-700 hover:underline"><Mail size={14} /> {m.email}</a>}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
