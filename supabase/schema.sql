-- ================================================================
-- SCHEMA SUPABASE: DORAMAFLIX
-- Execute este script no SQL Editor do seu projeto Supabase
-- ================================================================

-- 1. Tabela de Perfis de Usuários (Integrada com o Supabase Auth)
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  email text,
  full_name text,
  is_vip boolean default false,
  vip_expires_at timestamptz,
  payment_method text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Trigger para criar perfil automaticamente no cadastro do usuário
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name, is_vip)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
    false
  );
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 2. Tabela de Doramas (Catálogo)
create table if not exists public.doramas (
  id text primary key,
  title text not null,
  original_title text,
  synopsis text,
  country text not null,
  year integer default 2023,
  match_score integer default 98,
  age_rating text default '14+',
  genres text[] default '{}',
  poster_url text,
  banner_url text,
  episodes_count integer default 16,
  is_top10 boolean default false,
  top10_rank integer,
  is_trending boolean default false,
  is_dubbed boolean default false,
  has_subtitles boolean default true,
  views_count text default '1.2M',
  created_at timestamptz default now()
);

-- 3. Tabela de Episódios
create table if not exists public.episodes (
  id text primary key,
  dorama_id text references public.doramas(id) on delete cascade,
  number integer not null,
  title text not null,
  duration text default '45 min',
  thumbnail text,
  video_url text not null,
  video_type text default 'youtube', -- 'youtube', 'hls', 'mp4'
  youtube_id text,
  is_free boolean default false,
  synopsis text,
  created_at timestamptz default now()
);

-- 4. Tabela de Favoritos (Minha Lista)
create table if not exists public.favorites (
  user_id uuid references auth.users(id) on delete cascade,
  dorama_id text references public.doramas(id) on delete cascade,
  created_at timestamptz default now(),
  primary key (user_id, dorama_id)
);

-- ================================================================
-- POLÍTICAS DE SEGURANÇA (Row Level Security - RLS)
-- ================================================================
alter table public.profiles enable row level security;
alter table public.doramas enable row level security;
alter table public.episodes enable row level security;
alter table public.favorites enable row level security;

-- Perfis: Usuário vê e atualiza seu próprio perfil
create policy "Perfis visíveis pelo próprio usuário" on public.profiles
  for select using (auth.uid() = id);

create policy "Perfis atualizáveis pelo próprio usuário" on public.profiles
  for update using (auth.uid() = id);

-- Doramas e Episódios: Leitura pública para todos os visitantes do PWA
create policy "Doramas visíveis para todos" on public.doramas
  for select using (true);

create policy "Episódios visíveis para todos" on public.episodes
  for select using (true);

-- Favoritos: Apenas o dono pode gerenciar sua lista
create policy "Usuários gerenciam seus favoritos" on public.favorites
  for all using (auth.uid() = user_id);

-- ================================================================
-- SEED INICIAL: Inserir Doramas de Exemplo
-- ================================================================
insert into public.doramas (id, title, original_title, synopsis, country, year, match_score, age_rating, genres, poster_url, banner_url, episodes_count, is_top10, top10_rank, is_trending, is_dubbed, has_subtitles, views_count)
values
  ('pousando-no-amor', 'Pousando no Amor', 'Crash Landing on You (사랑의 불시착)', 'Um acidente de parapente leva uma herdeira sul-coreana a cair na Coreia do Norte e na vida de um oficial do exército.', 'Coreia do Sul', 2020, 99, '14+', ARRAY['Romance', 'Comédia', 'Drama'], 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=500&auto=format&fit=crop&q=80', 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1600&auto=format&fit=crop&q=80', 16, true, 1, true, true, true, '1.8M'),
  ('amor-oculto', 'Amor Oculto (Oficial WeTV)', 'Hidden Love (偷偷藏不住)', 'Sang Zhi se apaixona pelo melhor amigo de seu irmão mais velho quando ainda é jovem. Transmitido pelo canal oficial com legendas em Português!', 'China', 2023, 98, '12+', ARRAY['Romance', 'Comédia', 'Drama'], 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=500&auto=format&fit=crop&q=80', 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=1600&auto=format&fit=crop&q=80', 25, true, 2, true, false, true, '2.4M'),
  ('o-amor-entre-fada-e-demonio', 'Amor Entre Fada e Demônio (iQIYI Oficial)', 'Love Between Fairy and Devil (苍兰诀)', 'Uma fada celestial inocente liberta sem querer o temido Senhor da Lua. Grande sucesso oficial da iQIYI com visual épico e legendado em português.', 'China', 2022, 98, '14+', ARRAY['Fantasia', 'Romance', 'Histórico'], 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500&auto=format&fit=crop&q=80', 'https://images.unsplash.com/photo-1514539079130-25950c84af65?w=1600&auto=format&fit=crop&q=80', 36, true, 3, true, false, true, '3.9M')
on conflict (id) do nothing;

insert into public.episodes (id, dorama_id, number, title, duration, thumbnail, video_url, video_type, youtube_id, is_free, synopsis)
values
  ('cloy-ep1', 'pousando-no-amor', 1, 'Episódio 1: O Encontro Acidental', '70 min', 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=500&auto=format&fit=crop&q=80', 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', 'hls', null, true, 'Durante um voo de teste, Yoon Se-ri cai na fronteira proibida.'),
  ('cloy-ep2', 'pousando-no-amor', 2, 'Episódio 2: Um Segredo Perigoso', '73 min', 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500&auto=format&fit=crop&q=80', 'https://bitdash-a.akamaihd.net/content/sintel/hls/playlist.m3u8', 'hls', null, false, 'Capitão Ri tenta manter a presença de Se-ri em segredo.'),
  ('hl-ep1', 'amor-oculto', 1, 'Episódio 1: O Reencontro Oficial (YouTube)', '45 min', 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=500&auto=format&fit=crop&q=80', 'https://www.youtube.com/watch?v=0yL9L6a4K0s', 'youtube', '0yL9L6a4K0s', true, 'Transmissão oficial com legendas em português.'),
  ('hl-ep2', 'amor-oculto', 2, 'Episódio 2: Sentimentos Silenciosos', '46 min', 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=500&auto=format&fit=crop&q=80', 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', 'hls', null, false, 'Duan Jiaxu demonstra seu lado protetor.'),
  ('lbfd-ep1', 'o-amor-entre-fada-e-demonio', 1, 'Episódio 1: A Prisão da Torre Haotian', '45 min', 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500&auto=format&fit=crop&q=80', 'https://www.youtube.com/watch?v=J_1Jk-89Foc', 'youtube', 'J_1Jk-89Foc', true, 'Xiao Lanhua cai na torre e troca de corpo com o Lorde da Lua.')
on conflict (id) do nothing;
