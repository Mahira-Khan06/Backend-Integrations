create table public.notes (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null default auth.uid() references auth.users(id) on delete cascade,
  body text not null check (char_length(trim(body)) between 1 and 300)
);
alter table public.notes enable row level security;
revoke all on public.notes from anon, authenticated;
grant select, insert, update, delete on public.notes to authenticated;
create policy own_notes on public.notes for all to authenticated
using (owner = auth.uid()) with check (owner = auth.uid());
create index notes_owner on public.notes(owner);
