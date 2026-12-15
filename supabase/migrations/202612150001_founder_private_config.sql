create table public.founder_private_config (
 owner_id uuid primary key references auth.users(id) on delete cascade,
 config jsonb not null default '{}'::jsonb check (jsonb_typeof(config) = 'object'),
 updated_at timestamptz not null default now()
);
alter table public.founder_private_config enable row level security;
revoke all on public.founder_private_config from anon;
grant select, insert, update on public.founder_private_config to authenticated;
create policy founder_config_owner on public.founder_private_config for all to authenticated
using (owner_id = auth.uid() and private.has_role(array['founder','super_admin']))
with check (owner_id = auth.uid() and private.has_role(array['founder','super_admin']));
