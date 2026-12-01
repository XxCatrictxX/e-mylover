# e-mylover — Contexto del proyecto

> Documento maestro para el agente de desarrollo (vibecoding). Léelo completo antes de escribir código.
> El **diseño visual** vive en `DESIGN.md` y los **tokens de Tailwind** en `src/theme.css`. Este documento define qué construir, con qué stack, dónde vive cada dato y cómo se comporta cada parte.

---

## 0. Cómo usar este documento

- Este archivo define **qué construir, con qué stack, dónde vive cada dato y cómo debe comportarse cada parte**.
- Haz **únicamente lo que se te pida en cada solicitud**; no adelantes trabajo ni agregues módulos que no estén aquí.
- Si algo no está especificado, elige la opción más simple y avísalo al final de tu respuesta. No inventes funcionalidades.
- Idioma: **el código, tablas, variables y tipos en inglés; todos los textos visibles para el usuario en español** (Latinoamérica, tono cálido y cercano).

---

## 1. Resumen del producto

**e-mylover** es una aplicación web privada para dos personas (una pareja). Es una carta de cumpleaños (entregada con retraso) interactiva, inspirada en Taylor Swift (álbum *Lover*), con módulos adicionales. La usuaria principal es la novia, que la usará casi siempre desde un **iPhone (Safari)**.

**Módulos:**

1. **Inicio:** carrusel de imágenes, carta con efecto de escritura en vivo, música final suave, lluvia de flores de cerezo, mensaje de cumpleaños y selector de regalo.
2. **Estadísticas:** tiempo juntos, conflictos con "lo que aprendimos", corazón que crece.
3. **Preguntas:** ella le deja preguntas con plazo; si él no responde a tiempo, hay castigo.
4. **Juego:** pantalla "en desarrollo" (placeholder).
5. **Swiftie:** letras (imagen) + canción (MP3) con reproductor, una canción a la vez.
6. **Pines:** galería de pines (Taylor / kpop) con corazón.
7. **Admin** (solo él): panel para gestionar textos, música final, carrusel, canciones Swiftie y pines.

**Datos clave:**

| Dato | Valor |
|---|---|
| Nos conocimos | 22/01/2026 15:38, hora de Perú → `2026-01-22T15:38:00-05:00` |
| Cumpleaños de él | 6 de abril |
| Cumpleaños de ella | 12 de septiembre |
| Nombre de la app | `e-mylover` |

**Requisitos de experiencia (importantes):**

- Ella es neurodivergente y prefiere interfaces **limpias, ordenadas y sin saturación**. Pocos elementos por pantalla, comportamiento predecible, nada que se mueva o suene sin que ella lo inicie.
- Debe ser **rápida y fluida en iPhone**.
- Colores favoritos: celeste cielo y rosado tipo *Lover* (definidos en `DESIGN.md`).

---

## 2. Usuarios y roles

Solo existen **2 cuentas**. El rol se guarda en la tabla `profiles`.

| Rol | Quién | Puede |
|---|---|---|
| `partner` | Ella | Leer todo, elegir regalo, crear preguntas, marcar castigo cumplido, dar corazón a pines |
| `admin` | Él | Leer todo, registrar conflictos, responder preguntas, marcar regalo entregado, **usar el panel `/admin`** |

- El rol `admin` se asigna **manualmente** en el panel de Supabase (editar `profiles.role`) tras crear su cuenta. Por defecto todo usuario nuevo es `partner`.
- **Las reglas de permisos se aplican en la base de datos (RLS y políticas de Storage)**, nunca solo en el cliente. La UI solo oculta lo que no corresponde.

---

## 3. Stack y dependencias

| Capa | Elección |
|---|---|
| Framework | **React + Vite**, en **TypeScript** (`strict: true`) |
| Estilos | **Tailwind CSS v4** con `@tailwindcss/vite`; tokens en `src/theme.css` (ver `DESIGN.md`) |
| Rutas | `react-router-dom` |
| Backend | **Supabase**: Auth, Postgres, Storage (todo en Supabase, sin Cloudinary) |
| Música | **MP3 en Supabase Storage privado**, reproducidos con `<audio>` + Web Audio API (`GainNode`) |
| Despliegue | **Vercel** (SPA) |
| Fechas | `date-fns` |
| Íconos | `lucide-react`, solo la lista de `DESIGN.md` §7 más `ArrowUp` y `ArrowDown` (reordenar en el admin) |

**Dependencias prohibidas salvo aprobación:** librerías de animación (framer-motion, GSAP), librerías de carrusel, librerías de audio (Howler, Tone.js), TanStack Query, Redux/Zustand, librerías de partículas, librerías de validación (zod), librerías de procesamiento de imagen, UI kits (MUI, Chakra, shadcn).

**Cómo se resuelve lo que podría parecer que necesita librería:**

- Carrusel: CSS `scroll-snap` + puntos indicadores, sin autoplay por defecto.
- Flores de cerezo: un `<canvas>` propio y simple.
- Animaciones: transiciones CSS.
- Audio: un solo `<audio>` y `GainNode` nativo (sección 11).
- Redimensionar imágenes en el admin: APIs del navegador (`createImageBitmap` + `<canvas>`).
- Estado: `useState` / `useContext`. Datos: hooks simples con `useEffect`.

---

## 4. Principios de código (obligatorios)

1. **Reutilizar.** Si algo se usa en 2+ lugares, es un componente o hook compartido. Si se usa en 1 lugar, queda en su página.
2. **Sin relleno.** No agregues código "por si acaso", funciones sin uso, comentarios que repitan el código ni archivos vacíos.
3. **Sin abstracciones innecesarias.** Nada de capas, factories, wrappers genéricos ni patrones sofisticados. Funciones cortas y legibles.
4. **Cumple lo planeado.** No agregues funcionalidades, páginas ni dependencias que no estén en este documento.
5. **TypeScript estricto:** `strict: true`, `noUnusedLocals`, `noUnusedParameters`. **Prohibido `any`, `@ts-ignore`, `@ts-expect-error` y casts (`as`) para silenciar errores.** Los tipos de filas de la base de datos y de los JSON de contenido viven en `src/types/`. Los componentes tipan sus props con `interface`.
6. **Todo componente que carga datos maneja 3 estados:** cargando, error, vacío. (El estado de carga usa el loader con el corazón.)
7. **Mobile-first**, diseñado para ancho **390 px** (iPhone). Respeta *safe areas* de iOS (`env(safe-area-inset-*)`) y usa `dvh` en vez de `vh`. El panel `/admin` debe funcionar en móvil pero está pensado para escritorio.
8. **Áreas táctiles ≥ 44×44 px.**
9. **Sin colores, sombras ni tamaños de fuente hardcodeados.** Todo sale de los tokens de `src/theme.css` (definidos en `DESIGN.md`): clases semánticas como `bg-surface`, `text-ink`, `bg-accent`, `text-lg`, `rounded-card`. La paleta por defecto de Tailwind está desactivada.
10. **Textos personales nunca en el repositorio** (ver sección 5).
11. **`localStorage`: solo 2 claves propias de la app:** `loginAt` (sesión de 24 h) y `reduceMotion` (preferencia de movimiento). La sesión de Supabase guarda además sus propias claves por separado; no se tocan.

---

## 5. Dónde vive cada dato

**Regla de textos:**

- **Texto personal o narrativo** (carta, mensaje de cumpleaños, descripciones de conflictos, preguntas, títulos de canciones) → **en la nube**.
- **Etiquetas de interfaz** (botones, títulos de sección, mensajes de error, "Cargando…", nombres de las opciones de regalo) → **en el código**.

| Qué | Dónde |
|---|---|
| Carta y mensaje de cumpleaños | Storage privado: JSON en `private-content/texts/` (editables desde `/admin`) |
| Audios (música final y canciones Swiftie) | Storage privado `private-content` (MP3) |
| Imágenes de letras Swiftie | Storage privado `private-content` |
| Imágenes de Taylor (carrusel) y pines | Storage público `public-media` (WebP, 3 tamaños) |
| Regalo elegido, preguntas, conflictos, canciones, pines, likes | Base de datos Postgres |
| Opciones de regalo (4) | Código (`constants.ts`) |
| Ícono del corazón y favicon | **Repo** (`/public`), por ser pequeños y necesarios antes de cualquier red (loader, favicon). Es la única excepción. |
| Fechas (inicio de relación, cumpleaños) | `src/config/constants.ts` |

> Si el repo es público, las fechas de `constants.ts` serán visibles. Recomendado: repo **privado**. Alternativa: mover las fechas a `texts/config.json` en la nube.

---

## 6. Estructura de carpetas

```
e-mylover/
├─ public/
│  ├─ heart.svg                 # único ícono del corazón, limpio, sin la palabra "LOVER"
│  │                            # (header, loader, carta, GrowingHeart y favicon)
│  └─ apple-touch-icon.png      # 180x180 (ícono si ella agrega el sitio a su pantalla de inicio)
├─ src/
│  ├─ main.tsx
│  ├─ App.tsx                   # rutas + providers
│  ├─ index.css                 # Tailwind + import de theme.css
│  ├─ theme.css                 # bloque @theme con los tokens de DESIGN.md (incluye petal-1..3)
│  ├─ vite-env.d.ts
│  ├─ config/
│  │  └─ constants.ts
│  ├─ types/
│  │  ├─ database.ts            # tipo Database de supabase-js (Tables → Row/Insert/Update/Relationships)
│  │  └─ content.ts             # Letter, Birthday, GiftOption
│  ├─ lib/
│  │  ├─ supabase.ts            # createClient<Database>
│  │  ├─ storage.ts             # URLs públicas/firmadas, fetch/upload de JSON, upload de imágenes y MP3
│  │  └─ imageProcessing.ts     # redimensionar a WebP en el navegador (admin)
│  ├─ context/
│  │  ├─ AuthContext.tsx        # sesión, perfil, rol, login/logout, 24 h
│  │  └─ AudioContext.tsx       # un solo <audio> + GainNode (ver sección 11)
│  ├─ hooks/
│  │  ├─ useContent.ts          # carga un JSON de texto desde la nube
│  │  ├─ useReducedMotion.ts
│  │  └─ useNow.ts              # useNow(intervalMs): reloj para el cronómetro
│  ├─ components/               # compartidos entre páginas
│  │  ├─ Header.tsx
│  │  ├─ NavMenu.tsx
│  │  ├─ ProtectedRoute.tsx
│  │  ├─ AdminRoute.tsx
│  │  ├─ PageLoader.tsx         # loader con el corazón
│  │  ├─ CloudImage.tsx         # imagen de public-media con srcset (sección 10)
│  │  ├─ Button.tsx
│  │  ├─ Card.tsx
│  │  ├─ Badge.tsx              # insignias de estado
│  │  ├─ Field.tsx              # campo con etiqueta, contador y error
│  │  ├─ ConfirmDialog.tsx      # modal simple y accesible (borrados)
│  │  ├─ BottomBar.tsx          # barra fija inferior con pb-safe (carta, Swiftie)
│  │  ├─ ComingSoon.tsx
│  │  └─ StateMessage.tsx       # error / vacío
│  └─ pages/
│     ├─ Login.tsx
│     ├─ home/                  # Home.tsx + Carousel, Letter, Typewriter,
│     │                         # PetalRain, Birthday, GiftPicker
│     ├─ stats/                 # Stats.tsx + Timer, Countdowns, ConflictList,
│     │                         # ConflictForm, GrowingHeart
│     ├─ questions/             # Questions.tsx + QuestionForm, QuestionCard
│     ├─ game/Game.tsx
│     ├─ swiftie/               # Swiftie.tsx + AudioControls
│     ├─ pins/                  # Pins.tsx + PinCard
│     └─ admin/                 # Admin.tsx (índice) + TextsAdmin, CarouselAdmin,
│                               # SwiftieAdmin, PinsAdmin, ImageUploader
├─ supabase/
│  ├─ schema.sql                # SQL de las secciones 8.3 y 8.4
│  └─ README.md                 # pasos manuales (buckets, alta de cuentas)
├─ vercel.json                  # rewrite SPA → index.html
├─ .env.example
└─ CONTEXT.md / DESIGN.md
```

- Los componentes específicos de una página viven dentro de su carpeta. Solo suben a `components/` si se usan en 2+ páginas.
- Todas las páginas se cargan con `React.lazy` + `Suspense` (fallback: `PageLoader`).

---

## 7. Constantes y tipos base

`src/config/constants.ts`:

```ts
import type { GiftOption } from '../types/content';

// Todas las fechas se calculan con la hora local del dispositivo (ambos están en Perú).
export const RELATIONSHIP_START = '2026-01-22T15:38:00-05:00';
export const BIRTHDAYS = {
  him: { month: 4, day: 6 },
  her: { month: 9, day: 12 },
} as const;
export const MONTHSARY_DAY = 22; // "mesversario" cada día 22

export const SESSION_HOURS = 24;
export const MIN_QUESTION_HOURS = 1;

export const HEART_DAYS_PER_LEVEL = 3;
export const HEART_MAX_LEVEL = 121; // floor(365 / 3): llega al tope al cumplir 1 año

export const TYPEWRITER_MS_PER_CHAR = 25;
export const PETAL_COUNT = 30;
export const PETAL_DURATION_MS = 30000;
export const MUSIC_TARGET_VOLUME = 0.25; // 0–1, música final del inicio
export const MUSIC_FADE_MS = 3000;

export const CAROUSEL_SLOTS = 5;
export const IMAGE_WIDTHS = [480, 960, 1600] as const;
export const LYRICS_IMAGE_WIDTH = 1200;
export const WEBP_QUALITY = 0.8;
export const SIGNED_URL_TTL_SECONDS = 3600;

export const GIFT_OPTIONS: GiftOption[] = [
  { id: 'discord_nitro', label: 'Discord Nitro' },
  { id: 'steam_game', label: 'Juego de Steam', detailLabel: '¿Qué juego quieres?' },
  { id: 'google_play', label: 'Tarjeta de regalo de Google Play' },
  { id: 'free_choice', label: 'Lo que tú quieras', detailLabel: '¿Qué te gustaría?' },
];
```

> El plazo del regalo (7 días) **vive solo en el SQL** (sección 8.3); no existe constante en el código para evitar que se desincronicen. No hay `TIMEZONE`: no se usa `date-fns-tz`.

`src/types/content.ts`:

```ts
export type GiftOptionId = 'discord_nitro' | 'steam_game' | 'google_play' | 'free_choice';

export interface GiftOption {
  id: GiftOptionId;
  label: string;
  detailLabel?: string; // si existe, se pide un detalle en texto
}

export interface Letter {
  title: string;
  paragraphs: string[]; // la carta tiene 6 párrafos
  signature: string;
}

export interface Birthday {
  title: string;
  message: string;
  giftIntro: string;
}
```

**`src/types/database.ts`:** usa el formato `Database` de supabase-js (`Database → public → Tables → <tabla> → Row / Insert / Update / Relationships`), con los mismos nombres de columnas que el SQL de la sección 8.3 (fechas `timestamptz` como `string` ISO) y las 7 tablas (`profiles`, `gift_choice`, `questions`, `conflicts`, `swiftie_tracks`, `pins`, `pin_likes`). El cliente es `createClient<Database>`. Si es posible, generar el archivo con `supabase gen types typescript`; en ese caso reemplaza al manual (no mantener ambos). Los alias de uso (`Profile`, `Question`, etc.) se derivan de `Tables<'...'>`.

Variables de entorno (`.env.example`):

```
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
VITE_SIGNUP_ENABLED=true
```

La anon key es pública por diseño; la seguridad la dan las políticas RLS.

---

## 8. Supabase

### 8.1 Buckets y convención de nombres

Los nombres de archivo **los genera la app**; el usuario no tiene que nombrar nada a mano (se sube desde `/admin`).

**`public-media`** (público; solo imágenes no sensibles)

Cada imagen se guarda en **3 anchos** (WebP): `-480`, `-960`, `-1600`. En el código se referencia la **ruta base** sin sufijo.

| Uso | Ruta base | Archivos reales |
|---|---|---|
| Carrusel inicio (5 ranuras fijas) | `carousel/home-01` … `home-05` | `carousel/home-01-480.webp`, `-960.webp`, `-1600.webp` |
| Pines | `pins/<pinId>` (UUID generado en el cliente) | `pins/<pinId>-480.webp`, … |

**`private-content`** (privado; solo accesible con sesión)

| Uso | Ruta |
|---|---|
| Carta | `texts/letter.json` |
| Cumpleaños | `texts/birthday.json` |
| Música final del inicio (MP3) | `audio/home-final.mp3` |
| Letra Swiftie (imagen WebP, un solo tamaño de 1200 px) | `swiftie/lyrics/<trackId>-1200.webp` |
| Canción Swiftie (MP3) | `swiftie/audio/<trackId>.mp3` |

Todos los audios son **MP3 de 128–192 kbps** (compatible con iPhone y ligero).

### 8.2 Esquemas JSON de textos

Ver tipos `Letter` y `Birthday` (sección 7). Si el archivo no existe aún, `useContent` devuelve un estado vacío (no un error técnico) y `/admin/textos` muestra el formulario en blanco para crearlo.

### 8.3 SQL base

Ejecutar en el SQL Editor de Supabase (se guarda también en `supabase/schema.sql`).

```sql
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
  image_path text not null,          -- ruta base, ej: pins/<id>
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
```

### 8.4 Políticas RLS y Storage

```sql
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
```

> `gift_choice` y `questions` no restringen columnas por rol; la UI solo expone los campos correspondientes. Es un trade-off aceptado para una app de 2 personas.

---

## 9. Autenticación

- **Login con username + clave.** Supabase exige email, así que se convierte por detrás:
  `email = ${username.toLowerCase()}@emylover.app`. El usuario nunca ve el email.
- En Supabase: **desactivar "Confirm email"** (los correos no existen).
- Validación: username 3–20 caracteres `[a-z0-9_]`; clave mínimo 6 caracteres. Errores en español.
- **Orden de alta:** (1) él crea su cuenta, (2) en el panel de Supabase se pone `role = 'admin'`, (3) ella se registra, (4) se pone `VITE_SIGNUP_ENABLED=false` y se desactivan los registros en Supabase. Con el flag en `false` el botón "Registrarse" no se muestra.
- **Sesión de 24 horas:**
  - Al hacer login/registro **manualmente** (no en el listener `onAuthStateChange`, que también dispara `SIGNED_IN` al volver a la pestaña) se guarda `loginAt = Date.now()` en `localStorage`.
  - Al cargar la app, al volver a primer plano (`visibilitychange`) y cada minuto, si `Date.now() - loginAt > 24 h` → `signOut()` y redirigir a `/login`.
  - Es control de experiencia, no de seguridad fuerte.
- **Rutas protegidas:** todas excepto `/login`. `AdminRoute` además exige `isAdmin` (y RLS lo refuerza en la base de datos). Mientras se resuelve la sesión se muestra `PageLoader`.
- `AuthContext` expone (tipado): `user`, `profile` (con `role`), `isAdmin`, `loading`, `login`, `signup`, `logout`.

---

## 10. Archivos de la nube

**Objetivo:** que carguen rápido y sin perder calidad, sin aumentar el peso de la app.

### 10.1 Procesamiento de imágenes en el navegador (`lib/imageProcessing.ts`)

Como el admin sube imágenes desde la app, el redimensionado ocurre en el cliente (sin librerías):

- `resizeToWebp(file: File, width: number)` → `Promise<{ blob: Blob; width: number; height: number }>`.
  - Usa `createImageBitmap(file, { imageOrientation: 'from-image' })` (respeta la rotación EXIF) y un canvas; calidad `WEBP_QUALITY`.
  - **Nunca agranda:** si el original es más angosto que `width`, usa el ancho original.
  - Verifica que `blob.type === 'image/webp'`. Si el navegador no puede generar WebP, lanza un error en español: *"Este navegador no puede preparar imágenes. Usa Chrome, Edge o Firefox en computadora."* (Safari no es confiable para esto.)
- `uploadImageVariants(bucket, basePath, file, widths)` en `lib/storage.ts`: genera cada ancho, sube `basePath-<ancho>.webp` y devuelve el ancho/alto originales (para `pins.width/height`).

### 10.2 Componente `CloudImage`

**Solo para imágenes de `public-media`** (carrusel y pines). Las letras de Swiftie (bucket privado, URL firmada) usan un `<img>` propio con skeleton, no `CloudImage`.

Props: `path` (ruta base), `alt`, `width`, `height` (opcionales, para reservar espacio), `priority` (boolean), `sizes`, `className`.

- Construye `srcset` con `-480`, `-960`, `-1600` desde `public-media` y define `sizes` (por defecto `100vw`).
- `loading="lazy"` y `decoding="async"` por defecto; con `priority` usa `loading="eager"` + `fetchpriority="high"` (solo la primera imagen del carrusel).
- Reserva el espacio con `width/height` o `aspect-ratio` para evitar saltos de layout.
- Mientras carga muestra un bloque de color neutro (skeleton) y hace un fade-in corto al terminar (`onLoad`). Con `reduceMotion` sin fade.
- Si falla, muestra un estado de error discreto (no rompe la página).

### 10.3 Helpers en `lib/storage.ts`

- `publicUrl(path)` → URL pública de `public-media`.
- `signedUrls(paths)` → URLs firmadas de `private-content` en lote (TTL `SIGNED_URL_TTL_SECONDS`), para letras y audios. Se piden **al entrar a la página**. Si un audio o imagen falla al cargar, pedir una URL nueva y reintentar **una vez** (por si la firma venció).
- `fetchContent<T>(path)` → descarga y parsea un JSON de `private-content` con `storage.download()` (petición autenticada). Devuelve `null` si no existe.
- `saveContent(path, data)` → sube el JSON con `upsert: true`, `contentType: 'application/json'` y `cacheControl: '60'`.
- `uploadFile(bucket, path, file)` → sube un archivo tal cual (se usa para los MP3), con `upsert: true`.

> Reemplazar la imagen de una ranura del carrusel mantiene la misma ruta, así que el cambio puede tardar hasta ~1 hora en verse por la caché. Los pines, letras y canciones usan IDs nuevos, sin ese problema.

---

## 11. Audio (crítico en iPhone)

Reglas de Safari/iOS que condicionan el diseño:

1. **No hay autoplay.** El audio solo suena si antes hubo un gesto táctil de la usuaria.
2. **`audio.volume` no funciona en iOS.** El volumen programático se controla con **Web Audio API (`GainNode`)**.
3. Si el audio es de otro dominio (URLs firmadas de Supabase) y pasa por Web Audio, el `<audio>` necesita `crossOrigin = 'anonymous'` **antes** de asignar `src`; si no, Safari puede reproducir en silencio.

**`AudioContext.tsx`** (un único proveedor, una única instancia):

- Un solo elemento `<audio>` reutilizado para todo (música final y canciones Swiftie), conectado con `createMediaElementSource` → `GainNode` → destino.
- Expone: `unlock()`, `play(src, { volume?, fadeMs?, onEnded? })`, `pause()`, `setVolume(v)` e `isPlaying`.
- `unlock()` se llama dentro del primer gesto táctil: crea/reanuda el `AudioContext` y "prepara" el elemento reproduciendo y pausando de inmediato un **audio silencioso mínimo en data-URI** (no con `src` vacío, que falla en iOS), para permitir reproducción posterior.
- **Reutilizar el mismo `<audio>`** al cambiar de canción (`src` nuevo + `play()` en el handler `ended`), así iOS permite el avance automático entre canciones de Swiftie.
- Si `play()` es rechazado, mostrar un botón visible "Reproducir música" como alternativa. Nunca fallar en silencio.
- Al salir de una página, **pausar** su audio (la música del inicio no debe sonar en Swiftie).
- Respetar la decisión de ella: si pausa o baja el volumen, no volver a forzar sonido.
- No precargar audios hasta que se necesiten.

---

## 12. Páginas (especificación funcional)

Estilos visuales: ver `DESIGN.md`. Aquí solo comportamiento y datos.

### 12.1 `/login`

- Pestañas o enlace para alternar **Iniciar sesión / Registrarse**.
- Campos: username y clave. Mostrar/ocultar clave.
- El registro solo se muestra si `VITE_SIGNUP_ENABLED === 'true'`.
- Si ya hay sesión válida, redirigir a `/`.

### 12.2 `/` Inicio

Orden vertical:

1. **Carrusel** de `CAROUSEL_SLOTS` (5) imágenes `carousel/home-01..05`. Deslizable con `scroll-snap`, puntos indicadores, **sin autoplay**. Formato 4:3 con `object-cover`. La primera con `priority`.
2. **Carta**, máquina de estados:
   - `closed`: botón "Abrir carta". **Ese toque llama a `unlock()` del audio** (obligatorio por iOS). Nada se escribe ni suena hasta que ella lo toca. Pasa a `reading`.
   - `reading`: `Typewriter` escribe los `paragraphs` de `letter.json` (6 párrafos), párrafo a párrafo, a `TYPEWRITER_MS_PER_CHAR` por carácter.
     - Controles (en `BottomBar`): **Pausar/Reanudar** y **Saltar** (muestra todo el texto al instante). Tocar el texto acelera.
     - **Rendimiento en iPhone:** actualizar el texto por lotes con `requestAnimationFrame` (no un `setState` por carácter); los párrafos ya terminados se renderizan estáticos y solo el párrafo actual se re-renderiza.
     - La vista sigue el texto mientras se escribe; si ella hace scroll manual, deja de seguirlo.
     - Con `reduceMotion`: el texto aparece completo de inmediato.
     - Nota: una carta de 6 párrafos puede tardar 2–3 minutos con el efecto; por eso Pausa y Saltar son obligatorios.
   - `finished` (al terminar o al saltar):
     - Inicia `audio/home-final.mp3` con fade-in suave hasta `MUSIC_TARGET_VOLUME` en `MUSIC_FADE_MS`. Si el navegador rechaza `play()`, mostrar el botón "Reproducir música". Si el archivo no existe, no mostrar error ni botón.
     - Inicia `PetalRain` (canvas, `PETAL_COUNT` pétalos, se detiene tras `PETAL_DURATION_MS`; con `reduceMotion` no se muestra).
     - Muestra `Birthday` (título y mensaje de `birthday.json`), `GiftPicker` y un botón hacia `/estadisticas`.
   - No se guarda progreso: cada visita vuelve a `closed`. "Saltar" siempre está disponible.
3. **`GiftPicker`:**
   - Muestra las 4 opciones de `GIFT_OPTIONS`. Selección única; si la opción tiene `detailLabel`, aparece un campo de texto (máx. 120 caracteres).
   - Botón "Guardar elección" → `upsert` en `gift_choice` (`onConflict: 'user_id'`).
   - Si ya hay elección: la muestra con el **plazo restante** (`due_at`, 7 días; el servidor lo reinicia al cambiar opción o detalle) y un aviso: *"Si cambias tu elección, el plazo de una semana se reinicia."* Si `delivered_at` no es nulo, muestra "Entregado".
   - **Vista admin:** el bloque de regalo (elección de ella en solo lectura + botón **"Marcar como entregado"**, que actualiza `delivered_at`) se muestra **siempre** en Inicio, sin necesidad de abrir la carta (así él no dispara la música ni el efecto de escritura).

### 12.3 `/estadisticas`

1. **`Timer`**: tiempo desde `RELATIONSHIP_START` en años, meses, días, horas, minutos y segundos (`intervalToDuration` de date-fns). Usa `useNow(intervalMs)`: se actualiza **cada segundo**; con `reduceMotion` **oculta los segundos y se actualiza cada 60 s**. Está **aislado en su propio componente** para no re-renderizar toda la página y se pausa con la pestaña oculta. Muestra también el total de días juntos.
2. **`Countdowns`**: días que faltan para el próximo cumpleaños de él, el de ella y el próximo mesversario (día 22), calculados con la hora local del dispositivo.
3. **Conflictos** (en la interfaz siempre se llaman **"conflictos"**, nunca "peleas"):
   - Resumen: total de conflictos y **días desde el último** (calculado con `occurred_on` más reciente).
   - Lista cronológica inversa. Cada ítem: fecha, título, descripción y **"Lo que aprendimos"**.
   - **Solo admin:** formulario para agregar (fecha, título, descripción, lo que aprendimos) y poder editar/eliminar (con `ConfirmDialog`). La gestión de conflictos vive **aquí**, no en `/admin`.
4. **`GrowingHeart`**: corazón que crece cada `HEART_DAYS_PER_LEVEL` días.
   - `level = min(HEART_MAX_LEVEL, floor(daysTogether / HEART_DAYS_PER_LEVEL))` y `progress = level / HEART_MAX_LEVEL` (0–1).
   - El componente recibe `progress` y lo traduce a tamaño; **la apariencia exacta se define en `DESIGN.md`**.
   - Tope de tamaño en `progress = 1` (aprox. al cumplir 1 año, 22/01/2027). Más adelante podrán agregarse decoraciones por ocasión; **no implementarlas ahora**.
   - Mostrar un texto corto con el nivel o los días hasta el próximo crecimiento.

### 12.4 `/preguntas`

**Vista de ella (`partner`):**

- Formulario: pregunta (máx. 500 caracteres), **plazo** (horas; mínimo `MIN_QUESTION_HOURS`; ofrecer opciones rápidas 1 / 3 / 6 / 12 / 24 y campo para otro valor) y **castigo** si él no responde a tiempo (texto opcional, máx. 200).
- El envío manda `deadline_hours`; el **servidor** calcula `deadline_at`.
- Lista de sus preguntas con estado y cuenta regresiva. En las vencidas muestra el castigo y un control para marcar `punishment_done`.

**Vista de él (`admin`):**

- Lista de preguntas pendientes con cuenta regresiva y un campo de respuesta (máx. 1000) con botón **secundario** "Responder". Al responder, el servidor sella `answered_at`.
- Historial de respondidas y vencidas.

**Estados (función `getQuestionStatus`, devuelve `'pending' | 'answered' | 'late' | 'expired'`):**

| Condición | Estado |
|---|---|
| `answered_at` existe y `answered_at <= deadline_at` | `answered` (a tiempo) |
| `answered_at` existe y `answered_at > deadline_at` | `late` (cuenta como vencida) |
| `answered_at` nulo y `now > deadline_at` | `expired` |
| `answered_at` nulo y `now <= deadline_at` | `pending` |

- Los datos se recargan al montar la página y al volver a primer plano (`visibilitychange`). **No usar Realtime ni notificaciones push.**

### 12.5 `/juego`

- Usa `ComingSoon` (componente reutilizable): título, breve descripción del tipo de juego, botones deshabilitados (p. ej. "Jugar", "Cómo se juega") y un mensaje claro de **"En desarrollo"**.
- Sin lógica de juego. Solo dejar el espacio listo.

### 12.6 `/swiftie`

- Lee `swiftie_tracks` ordenadas por `position`. Obtiene en lote las URLs firmadas de la letra y del audio de la canción actual (y puede precargar la siguiente).
- Muestra **una canción a la vez**: título, imagen de la letra (un `<img>` propio con URL firmada y skeleton; reintento único si la firma venció) y el reproductor `AudioControls` en una `BottomBar`.
- **`AudioControls`:** play/pausa, control de volumen (vía `setVolume`/`GainNode`) y anterior/siguiente.
- La reproducción empieza solo tras el primer toque en play (`unlock()` + `play()`).
- **Avance automático:** al terminar la canción (`onEnded`) pasa a la siguiente (imagen + audio) y sigue reproduciendo. En la última, se detiene (no vuelve a empezar sola).
- Se puede avanzar o retroceder a mano **solo con los botones** (sin deslizar). Si estaba reproduciendo, la nueva canción empieza a sonar; si estaba en pausa, queda cargada en pausa.
- Al salir de la página se pausa el audio.
- Estados: cargando, error, vacío.

### 12.7 `/pines`

- Lee `pins` ordenados por `created_at` desc, más los `pin_likes` de la usuaria actual.
- Lista con scroll vertical (columna simple en móvil, respetando `width/height` para no saltar). Imágenes con `CloudImage` y carga diferida; cargar por tandas (p. ej. 20) si hay muchas.
- Botón de corazón por pin: alterna `insert` / `delete` en `pin_likes` con actualización optimista y reversión si falla.
- Solo lectura para ambos; los pines los agrega él desde `/admin/pines`.

### 12.8 `/admin` (solo admin)

Índice con 4 secciones (rutas anidadas, cargadas con lazy). Interfaz funcional y sobria, con los mismos tokens de `DESIGN.md`. Pensada para escritorio (Chrome/Edge/Firefox) por el procesamiento de imágenes.

**`/admin/textos`**
- Editar `letter.json`: título, lista de párrafos (agregar, quitar, reordenar con `ArrowUp`/`ArrowDown`, editar) y firma.
- Editar `birthday.json`: título, mensaje y texto de introducción del regalo.
- **Música final:** subir/reemplazar el MP3 (`audio/home-final.mp3`) e indicar si ya existe.
- Si un JSON no existe, formulario en blanco. Guardar con `saveContent`. Mostrar confirmación de guardado.

**`/admin/carrusel`**
- Muestra las `CAROUSEL_SLOTS` (5) ranuras con la miniatura actual (o vacía) y un botón **"Reemplazar"** que sube la imagen a `carousel/home-0N` con los 3 anchos.
- Aviso visible: *"Usa imágenes en proporción 4:3 para que no se recorten."*

**`/admin/swiftie`**
- Lista de canciones con orden. Agregar: título, archivo MP3 e imagen de la letra. `trackId` se genera con `crypto.randomUUID()` y se usa como `id` de la fila; el audio se sube a `swiftie/audio/<trackId>.mp3` y la letra a `swiftie/lyrics/<trackId>-1200.webp` (ancho `LYRICS_IMAGE_WIDTH`).
- Editar título, reemplazar archivos, eliminar (con `ConfirmDialog`; borra también los 2 archivos del Storage) y reordenar con botones subir/bajar (intercambia `position`).

**`/admin/pines`**
- Subir una o varias imágenes: por cada una, `pinId = crypto.randomUUID()`, sube los 3 anchos a `pins/<pinId>-*.webp` e inserta la fila (`id = pinId`, `image_path = pins/<pinId>`, `width`, `height`).
- Cuadrícula con miniatura y botón eliminar (`ConfirmDialog`; borra los 3 archivos y la fila). Editar el `caption` opcional.

**`ImageUploader`** (componente compartido): selector de archivo, vista previa, progreso, errores en español.

---

## 13. Navegación y header

- **Header** (visible solo con sesión; no aparece en `/login`): nombre **"e-mylover"** (con el ícono de corazón) y botón de menú. En móvil el usuario y "Cerrar sesión" viven dentro del menú; con ancho de escritorio se muestran también a la derecha del header. No existe estado "sin sesión" en el header: sin sesión solo se ve `/login`.
- El menú se genera desde **un único arreglo de rutas** (etiqueta, ruta, ícono opcional, `adminOnly?: boolean`), usado también por el router. Agregar una página futura = agregar un elemento al arreglo.
- Entradas: Inicio, Estadísticas, Preguntas, Juego, Swiftie, Pines y **Admin** (solo visible para el admin).
- El patrón visual del menú (hoja desde abajo) está en `DESIGN.md`.
- Incluir un interruptor de **"Reducir animaciones"** accesible desde el menú (guarda `reduceMotion`; por defecto toma `prefers-reduced-motion`).

---

## 14. Comportamiento sensorial y accesibilidad (reglas, no estilos)

- Nada se mueve, suena o aparece de forma inesperada: la carta empieza al tocar "Abrir carta" y las canciones de Swiftie solo al presionar play.
- Respetar `prefers-reduced-motion` y el interruptor propio (hook `useReducedMotion`).
- Un solo foco visual por pantalla; evitar mostrar varios elementos animados a la vez.
- **Un solo botón principal por pantalla.** Las acciones alternas son secundarias (p. ej. "Responder" en Preguntas del admin). Única excepción documentada: el botón play/pausa del reproductor de Swiftie.
- Textos legibles: tamaño base cómodo en móvil, buen interlineado, longitud de línea moderada.
- `alt` en imágenes (descriptivo en carrusel/pines; vacío en las puramente decorativas).
- Controles con etiquetas accesibles (`aria-label`) y estados claros (cargando / error / vacío).
- Mensajes de error amables y específicos, sin lenguaje técnico.

---

## 15. Estilos y diseño

Todo el diseño visual está en **`DESIGN.md`** y se implementa con los tokens de **`src/theme.css`** (bloque `@theme` de Tailwind v4, importado desde `src/index.css`):

- Paleta (celeste cielo + rosa *Lover*, incluidos los tonos `petal-1..3` de los pétalos), tipografía, espaciado, radios y sombras.
- Estilos de `Button`/`Card`, patrón del menú, carrusel, carta y botón "Abrir carta", corazón y sus etapas, pétalos, loader, reproductor de Swiftie (`AudioControls`), panel admin y uso de las ilustraciones de Taylor.

Reglas para el código:

- No hardcodear colores, fuentes ni sombras en componentes: usar solo los tokens (`surface`, `ink`, `accent`, `sky`…).
- No tomar decisiones de paleta, tipografía ni ilustración que no estén en `DESIGN.md`.
- Si algo visual no está definido, elegir lo más simple con los tokens existentes y avisarlo.

---

## 16. Despliegue y rendimiento

**Sin PWA por ahora:** no hay `manifest`, service worker ni modo offline. Solo:

- Favicon (`heart.svg`) y `apple-touch-icon.png` (180×180) en `index.html`.
- `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">` y `theme-color`.

**Vercel:**

- `vercel.json` con rewrite de todas las rutas a `/index.html`.
- Variables de entorno `VITE_*` configuradas en el panel de Vercel.

**Rendimiento:**

- Rutas con `React.lazy`; el bundle inicial incluye solo login, layout y router.
- Imágenes de `public-media` siempre vía `CloudImage` (WebP, `srcset`, lazy).
- Audios sin precarga hasta que se necesiten; URLs firmadas pedidas solo al entrar a la página que las usa.
- `PetalRain` y el reloj se pausan con la pestaña oculta.
- Objetivo: carga inicial rápida en 4G; revisar con Lighthouse móvil al final.

---

## 17. Decisiones y pendientes

**Decisiones confirmadas:** TypeScript · todo en Supabase (sin Cloudinary) · bucket privado para textos, letras y audios · canciones en MP3 alojadas en Supabase (sin embeds) · sin PWA por ahora · él tiene cuenta admin y panel admin · los conflictos se gestionan en Estadísticas · regalo con plazo de 1 semana que se reinicia al cambiar · solo ella pregunta y ella elige el castigo · corazón con tope de tamaño.

**Decisiones tomadas por defecto** (cámbialas si no te convencen):

| # | Decisión | Motivo |
|---|---|---|
| 1 | El panel admin cubre: Textos (+ música final), Carrusel, Swiftie y Pines | Lo que necesita para cargar todo el contenido |
| 2 | Las imágenes se suben desde el admin y se redimensionan a WebP en el navegador | Sin scripts ni nombres manuales |
| 3 | El admin de imágenes se usa desde Chrome/Edge/Firefox de escritorio | Safari no genera WebP de forma confiable |
| 4 | Todos los audios son MP3 de 128–192 kbps | Compatibles con iPhone y ligeros |
| 5 | Las 4 opciones de regalo viven en el código, no en un JSON de la nube | No son texto personal; evita desajustes con la base de datos |
| 6 | Castigo lo define ella **al crear la pregunta** | Reglas claras desde el inicio |
| 7 | Respuesta tardía cuenta como vencida | Coherente con la regla del plazo |
| 8 | Sin notificaciones push ni Realtime | Complejidad innecesaria en la v1 |
| 9 | Carta sin guardar progreso; siempre vuelve a `closed` | Más simple; puede releerla con "Saltar" |
| 10 | Pétalos se detienen a los 30 s y se pueden reducir | Cuidado sensorial |
| 11 | Corazón alcanza el tope al cumplir 1 año (nivel 121 = 363 días) | Hito natural; la diferencia de 2 días es aceptable |
| 12 | Se agrega "días desde el último conflicto" | Enfoque constructivo (fácil de quitar) |
| 13 | Al terminar la última canción de Swiftie, el reproductor se detiene | Evita sonido inesperado |
| 14 | Un único `heart.svg` limpio (sin "LOVER") para todo, incluido el favicon | Se lee a cualquier tamaño y evita assets duplicados |
| 15 | Swiftie sin deslizar: solo botones anterior/siguiente | DESIGN no define el gesto; más predecible |
| 16 | Con "reducir animaciones" el cronómetro oculta los segundos y actualiza cada 60 s | Un número que cambia cada segundo es movimiento continuo |
| 17 | El bloque de regalo del admin se ve siempre en Inicio | Él no debería tener que abrir la carta (y disparar música) para entregarlo |
| 18 | El plazo del regalo (7 días) vive solo en el SQL | Evita desincronizar constante y trigger |

**Material que falta aportar:**

- [ ] 5 ilustraciones de Taylor para el carrusel, en proporción 4:3 (se suben desde `/admin/carrusel`)
- [ ] Ícono del corazón limpio, sin la palabra "LOVER": `public/heart.svg` (SVG transparente preferido; si solo hay PNG, transparente y mínimo 512×512 como `public/heart.png`) y su versión 180×180 como `public/apple-touch-icon.png`
- [ ] Carta (6 párrafos) y mensaje de cumpleaños (puede incluir "feliz cumpleaños atrasado"), que se cargan desde `/admin/textos`
- [ ] MP3 de la canción final del inicio (se sube desde `/admin/textos`)
- [ ] Canciones Swiftie: MP3 + imagen de la letra de cada una (se suben desde `/admin/swiftie`)
- [ ] Primeros pines
- [ ] Definir el tema del juego (más adelante)

**Riesgos a vigilar:**

- **Audio en iPhone:** autoplay bloqueado y `volume` ignorado (resuelto con `unlock()` + `GainNode`). Si algo suena en silencio, revisar `crossOrigin` y el estado del `AudioContext`. Probar también si el interruptor de silencio del iPhone silencia el audio que pasa por Web Audio. Probar siempre en un iPhone real, no solo en emulador.
- **Pausa del plan gratuito de Supabase por inactividad:** verificar la política vigente; si aplica, la app podría fallar si no se usa por días. Mitigar con uso periódico, un ping programado o un plan de pago.
- **Límites de almacenamiento, ancho de banda y tamaño por archivo** del plan de Supabase: los MP3 son lo más pesado.
- **Derechos de autor** de audios y letras: mantenerlos en el bucket privado y fuera del repositorio.

---

## 18. Fuera de alcance (v1)

PWA instalable, notificaciones push, modo offline, lógica del juego, múltiples idiomas, comentarios, decoraciones del corazón por ocasión, embeds de servicios de música, más de 2 usuarios.
