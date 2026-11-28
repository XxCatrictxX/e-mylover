-- ========== PERFILES Y ROLES ==========
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null,
  role text not null default 'partner' check (role in ('admin','partner')),
  created_at timestamptz not null default now()
);

create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, username)
  values (new.id, split_part(new.email, '@', 1));
  return new;
end $$;

create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

create function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

-- ========== REGALO ==========
create table public.gift_choice (
  user_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  option text not null check (option in ('discord_nitro','steam_game','google_play','free_choice')),
  detail text,
  chosen_at timestamptz not null default now(),
  due_at timestamptz not null default now() + interval '7 days',
  delivered_at timestamptz
);

-- Si cambia la opción o el detalle, el plazo de 7 días se reinicia
create function public.reset_gift_deadline() returns trigger
language plpgsql as $$
begin
  if new.option is distinct from old.option or new.detail is distinct from old.detail then
    new.chosen_at := now();
    new.due_at := now() + interval '7 days';
    new.delivered_at := null;
  end if;
  return new;
end $$;

create trigger gift_reset before update on public.gift_choice
for each row execute function public.reset_gift_deadline();

-- ========== PREGUNTAS ==========
create table public.questions (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null default auth.uid() references auth.users(id),
  text text not null,
  punishment text,
  deadline_hours integer not null check (deadline_hours >= 1),
  deadline_at timestamptz not null default now(),  -- el trigger lo sobrescribe; el default evita exigirlo en el Insert tipado
  created_at timestamptz not null default now(),
  answer text,
  answered_at timestamptz,
  punishment_done boolean not null default false
);

-- El servidor calcula el plazo y la hora de respuesta (no el reloj del teléfono)
create function public.set_question_times() returns trigger
language plpgsql as $$
begin
  if tg_op = 'INSERT' then
    new.deadline_at := now() + make_interval(hours => new.deadline_hours);
  elsif new.answer is not null and old.answer is null then
    new.answered_at := now();
  end if;
  return new;
end $$;

create trigger question_times before insert or update on public.questions
for each row execute function public.set_question_times();

-- ========== CONFLICTOS ==========
create table public.conflicts (
  id uuid primary key default gen_random_uuid(),
  occurred_on date not null,
  title text not null,
  description text,
  learned text,
  created_at timestamptz not null default now()
);

-- ========== SWIFTIE ==========
create table public.swiftie_tracks (
  id uuid primary key default gen_random_uuid(),
  position integer not null,
  title text not null,
  lyrics_image_path text not null,   -- ruta completa, ej: swiftie/lyrics/<id>-1200.webp
  audio_path text not null,          -- ruta completa, ej: swiftie/audio/<id>.mp3
  created_at timestamptz not null default now()
);

-- ========== PINES ==========
create table public.pins (
  id uuid primary key default gen_random_uuid(),
  image_path text not null,          -- ruta base, ej: pins/<pinId>
  width integer,
  height integer,
  caption text,
  created_at timestamptz not null default now()
);

create table public.pin_likes (
  pin_id uuid not null references public.pins(id) on delete cascade,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  primary key (pin_id, user_id)
);

alter table public.profiles       enable row level security;
alter table public.gift_choice    enable row level security;
alter table public.questions      enable row level security;
alter table public.conflicts      enable row level security;
alter table public.swiftie_tracks enable row level security;
alter table public.pins           enable row level security;
alter table public.pin_likes      enable row level security;

-- Lectura para cualquier usuario autenticado
create policy "read_profiles"  on public.profiles       for select to authenticated using (true);
create policy "read_gift"      on public.gift_choice    for select to authenticated using (true);
create policy "read_q"         on public.questions      for select to authenticated using (true);
create policy "read_conflicts" on public.conflicts      for select to authenticated using (true);
create policy "read_tracks"    on public.swiftie_tracks for select to authenticated using (true);
create policy "read_pins"      on public.pins           for select to authenticated using (true);
create policy "read_likes"     on public.pin_likes      for select to authenticated using (true);

-- Regalo: ella inserta/actualiza el suyo; el admin puede actualizar (marcar entregado)
create policy "gift_insert" on public.gift_choice for insert to authenticated
  with check (user_id = auth.uid() and not public.is_admin());
create policy "gift_update" on public.gift_choice for update to authenticated
  using (user_id = auth.uid() or public.is_admin());

-- Preguntas: solo ella crea; ambos pueden actualizar (él responde, ella marca castigo)
create policy "q_insert" on public.questions for insert to authenticated
  with check (author_id = auth.uid() and not public.is_admin());
create policy "q_update" on public.questions for update to authenticated using (true);

-- Conflictos, canciones y pines: solo el admin escribe
create policy "conflicts_write" on public.conflicts for all to authenticated
  using (public.is_admin()) with check (public.is_admin());
create policy "tracks_write" on public.swiftie_tracks for all to authenticated
  using (public.is_admin()) with check (public.is_admin());
create policy "pins_write" on public.pins for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- Likes: cada quien gestiona los suyos
create policy "likes_insert" on public.pin_likes for insert to authenticated with check (user_id = auth.uid());
create policy "likes_delete" on public.pin_likes for delete to authenticated using (user_id = auth.uid());

-- Storage: el bucket privado se lee con sesión; ambos buckets solo los escribe el admin
-- (public-media se marca como "public" al crearlo, así sus URLs públicas no necesitan política de lectura)
create policy "private_content_read" on storage.objects for select to authenticated
  using (bucket_id = 'private-content');
create policy "admin_write_public_media" on storage.objects for all to authenticated
  using (bucket_id = 'public-media' and public.is_admin())
  with check (bucket_id = 'public-media' and public.is_admin());
create policy "admin_write_private_content" on storage.objects for all to authenticated
  using (bucket_id = 'private-content' and public.is_admin())
  with check (bucket_id = 'private-content' and public.is_admin());
