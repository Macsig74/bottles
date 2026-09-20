-- Refus d'une proposition de date par un admin.
-- La date reste visible barrée pendant 2 jours, puis disparaît (filtré côté app).

-- 1. Autoriser le statut 'rejected' (colonne text + CHECK, ou type enum)
do $$
declare
  coltype text;
begin
  select atttypid::regtype::text
    into coltype
  from pg_attribute
  where attrelid = 'public.rehearsal_sessions'::regclass
    and attname = 'status'
    and attnum > 0;

  if coltype not in ('text', 'character varying') and coltype not like 'character varying%' then
    -- status est un enum : on y ajoute la valeur
    execute format('alter type %s add value if not exists ''rejected''', coltype);
  end if;
end $$;

alter table public.rehearsal_sessions
  drop constraint if exists rehearsal_sessions_status_check;

do $$
declare
  coltype text;
begin
  select atttypid::regtype::text
    into coltype
  from pg_attribute
  where attrelid = 'public.rehearsal_sessions'::regclass
    and attname = 'status'
    and attnum > 0;

  if coltype = 'text' or coltype like 'character varying%' then
    alter table public.rehearsal_sessions
      add constraint rehearsal_sessions_status_check
      check (status in ('pending', 'confirmed', 'cancelled', 'rejected'));
  end if;
end $$;

-- 2. Traçabilité du refus
alter table public.rehearsal_sessions
  add column if not exists rejected_at timestamptz,
  add column if not exists rejected_by uuid references public.profiles(id) on delete set null;

-- 3. Index pour le filtre "refusée depuis moins de 2 jours"
create index if not exists rehearsal_sessions_rejected_at_idx
  on public.rehearsal_sessions (rejected_at);

-- ⚠️ Conséquence de rejected_by : rehearsal_sessions référence maintenant
-- profiles DEUX fois (proposed_by et rejected_by). Tout embed PostgREST doit
-- donc être désambiguïsé, sinon la requête échoue (PGRST201) :
--     .select('*, profiles!proposed_by(name)')   ✅
--     .select('*, profiles(name)')               ❌
