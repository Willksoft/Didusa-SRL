-- Mensajes del formulario de contacto (Didusa SRL y Didusa Jamaica).
-- Ejecutar UNA vez en Supabase: SQL Editor > New query > pegar todo > Run.
-- Hasta que se ejecute, el formulario sigue funcionando por WhatsApp pero no guarda copia.

create table if not exists public.contact_messages (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  site        text not null default 'srl' check (site in ('srl', 'jamaica')),
  name        text not null check (char_length(name) between 2 and 120),
  phone       text not null check (char_length(phone) between 7 and 40),
  email       text check (email is null or char_length(email) <= 160),
  message     text not null check (char_length(message) between 10 and 4000),
  page        text check (page is null or char_length(page) <= 200),
  handled     boolean not null default false
);

create index if not exists contact_messages_created_at_idx on public.contact_messages (created_at desc);

alter table public.contact_messages enable row level security;

-- El sitio web (visitante anónimo) solo puede AÑADIR mensajes; no puede leerlos ni borrarlos.
drop policy if exists "contact_messages_insert_public" on public.contact_messages;
create policy "contact_messages_insert_public" on public.contact_messages
  for insert to anon, authenticated with check (handled = false);

-- Solo quien inicia sesión en el panel /admin puede leer, marcar como atendido y borrar.
drop policy if exists "contact_messages_select_admin" on public.contact_messages;
create policy "contact_messages_select_admin" on public.contact_messages
  for select to authenticated using (true);

drop policy if exists "contact_messages_update_admin" on public.contact_messages;
create policy "contact_messages_update_admin" on public.contact_messages
  for update to authenticated using (true) with check (true);

drop policy if exists "contact_messages_delete_admin" on public.contact_messages;
create policy "contact_messages_delete_admin" on public.contact_messages
  for delete to authenticated using (true);

grant insert on public.contact_messages to anon, authenticated;
grant select, update, delete on public.contact_messages to authenticated;
