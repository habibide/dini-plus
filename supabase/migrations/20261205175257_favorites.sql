-- Favoris : chaque compte garde sa liste de professeurs, visible de lui seul.
create table public.favorites (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  teacher_id text not null references public.teachers (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, teacher_id)
);
create index favorites_teacher_idx on public.favorites (teacher_id);

alter table public.favorites enable row level security;
revoke all on public.favorites from anon, authenticated;
grant select, delete on public.favorites to authenticated;
grant insert (teacher_id) on public.favorites to authenticated;

create policy "mes favoris (lecture)" on public.favorites for select to authenticated using (user_id = (select auth.uid()));
create policy "mes favoris (ajout)" on public.favorites for insert to authenticated with check (user_id = (select auth.uid()));
create policy "mes favoris (retrait)" on public.favorites for delete to authenticated using (user_id = (select auth.uid()));
