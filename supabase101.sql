-- Run once in a dedicated Supabase project with anonymous sign-ins enabled.
begin;
create table public.ek_saves (
 owner uuid not null references auth.users(id) on delete cascade,
 slot smallint not null check (slot between 0 and 2),
 payload jsonb not null check (octet_length(payload::text)<=500000 and
   payload @> '{"game":"EMPRESS KAB","format":1}' and
   payload ? 'state' and jsonb_typeof(payload->'state')='object'),
 saved_at timestamptz not null default clock_timestamp(),
 primary key(owner,slot)
);
alter table public.ek_saves enable row level security;
revoke all on public.ek_saves from public,anon,authenticated;
grant select,insert(owner,slot,payload),update(payload) on public.ek_saves to authenticated;
create policy ek_owner on public.ek_saves for all to authenticated
 using ((select auth.uid())=owner) with check ((select auth.uid())=owner);
create function public.ek_update_time() returns trigger language plpgsql set search_path='' as $$
begin
 new.saved_at=clock_timestamp();
 return new;
end;
$$;
create trigger ek_stamp before update on public.ek_saves for each row execute function public.ek_update_time();
commit;
