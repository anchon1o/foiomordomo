-- Foi o mordomo: partidas en liña (proxecto xogos)
create table if not exists public.foi_salas(
  cod text primary key check (cod ~ '^[A-Z]{4}$'),
  v integer not null default 1,
  estado jsonb not null,
  cando timestamptz not null default now()
);
comment on table public.foi_salas is 'Foi o mordomo: partidas en liña. Só le e escribe a Edge Function foi.';
create index if not exists foi_salas_cando_idx on public.foi_salas(cando);
alter table public.foi_salas enable row level security;
revoke all on public.foi_salas from anon, authenticated;
-- O único que ve a web: o número de versión, para saber se hai algo novo
create or replace function public.foi_v(p_cod text) returns integer
language sql stable security definer set search_path = '' as $$ select v from public.foi_salas where cod = p_cod $$;
revoke all on function public.foi_v(text) from public;
grant execute on function public.foi_v(text) to anon, authenticated;
