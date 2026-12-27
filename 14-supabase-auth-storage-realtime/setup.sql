insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values ('private-demo','private-demo',false,4096,array['text/plain']);
create policy upload_own on storage.objects for insert to authenticated
with check (bucket_id='private-demo' and (storage.foldername(name))[1]=auth.uid()::text);
create policy read_own on storage.objects for select to authenticated
using (bucket_id='private-demo' and (storage.foldername(name))[1]=auth.uid()::text);

create table public.uploads (
 id uuid primary key,
 owner uuid not null default auth.uid() references auth.users(id) on delete cascade,
 path text not null check (path = owner::text || '/' || id::text || '.txt')
);
alter table public.uploads enable row level security;
revoke all on public.uploads from anon, authenticated;
grant select,insert on public.uploads to authenticated;
create policy own_uploads on public.uploads for select to authenticated using(owner=auth.uid());
create policy new_uploads on public.uploads for insert to authenticated with check(owner=auth.uid());
alter publication supabase_realtime add table public.uploads;
