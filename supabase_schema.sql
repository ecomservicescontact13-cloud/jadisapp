-- =====================================================================
-- JADIS - SUPABASE DATABASE SCHEMA & ROW LEVEL SECURITY (RLS) POLICIES
-- =====================================================================
-- Ce script configure la structure des tables PostgreSQL, l'automatisation
-- de la création de profil, et applique les politiques de sécurité (RLS)
-- pour crypter/restreindre l'accès aux discussions privées et aux données Reflet.
--
-- Exécutez ce script dans l'éditeur SQL (SQL Editor) de votre tableau de bord Supabase.

-- Active l'extension uuid-ossp pour la génération d'identifiants
create extension if not exists "uuid-ossp";

-- ==========================================
-- 1. TABLES & CONTRAINTES
-- ==========================================

-- Table: Profiles (Profils utilisateurs liés à Supabase Auth)
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  name text not null,
  avatar_seed text,
  archetype text default 'Voyageur',
  domain text default 'priere',
  city text,
  is_admin boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Table: Reflet History (Historique des scores de reflet)
create table if not exists public.reflet_history (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  score integer not null check (score >= 0 and score <= 100),
  archetype text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Table: Owned Cards (Cartes débloquées par l'utilisateur)
create table if not exists public.owned_cards (
  user_id uuid references public.profiles(id) on delete cascade not null,
  card_id text not null,
  unlocked_at timestamp with time zone default timezone('utc'::text, now()) not null,
  primary key (user_id, card_id)
);

-- Table: Community Groups (Cercles de soutien communautaires)
create table if not exists public.community_groups (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  description text,
  theme text not null,
  max_members integer default 5 not null,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Table: Group Members (Membres faisant partie d'un cercle)
create table if not exists public.group_members (
  group_id uuid references public.community_groups(id) on delete cascade not null,
  user_id uuid references public.profiles(id) on delete cascade not null,
  joined_at timestamp with time zone default timezone('utc'::text, now()) not null,
  primary key (group_id, user_id)
);

-- Table: Buddies (Binômes compagnons spirituels)
create table if not exists public.buddies (
  id uuid default gen_random_uuid() primary key,
  user1_id uuid references public.profiles(id) on delete cascade not null,
  user2_id uuid references public.profiles(id) on delete cascade not null,
  affinity text not null,
  streak_days integer default 0 not null,
  last_check_in timestamp with time zone,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  constraint unique_buddy_pair unique (user1_id, user2_id)
);

-- Table: Chat Messages (Messages de discussion sécurisés)
create table if not exists public.chat_messages (
  id uuid default gen_random_uuid() primary key,
  room_id uuid not null, -- ID du cercle (groups) ou de la relation compagnon (buddies)
  sender_id uuid references public.profiles(id) on delete cascade not null,
  sender_name text not null,
  text text not null,
  timestamp timestamp with time zone default timezone('utc'::text, now()) not null
);

-- ==========================================
-- 2. ACTIVATION DE LA SÉCURITÉ (RLS)
-- ==========================================

alter table public.profiles enable row level security;
alter table public.reflet_history enable row level security;
alter table public.owned_cards enable row level security;
alter table public.community_groups enable row level security;
alter table public.group_members enable row level security;
alter table public.buddies enable row level security;
alter table public.chat_messages enable row level security;

-- ==========================================
-- 3. POLITIQUES DE SÉCURITÉ (RLS POLICIES)
-- ==========================================

-- --- POLITIQUES PROFILES ---
create policy "Allow public read access to profiles" on public.profiles
  for select using (true);

create policy "Allow users to update their own profile" on public.profiles
  for update using (auth.uid() = id);

-- --- POLITIQUES REFLET HISTORY ---
create policy "Users can read their own reflet history" on public.reflet_history
  for select using (auth.uid() = user_id);

create policy "Users can insert their own reflet history" on public.reflet_history
  for insert with check (auth.uid() = user_id);

create policy "Users can delete their own reflet history" on public.reflet_history
  for delete using (auth.uid() = user_id);

-- --- POLITIQUES OWNED CARDS ---
create policy "Users can view their own owned cards" on public.owned_cards
  for select using (auth.uid() = user_id);

create policy "Users can unlock cards for themselves" on public.owned_cards
  for insert with check (auth.uid() = user_id);

-- --- POLITIQUES COMMUNITY GROUPS ---
create policy "Allow authenticated read of groups" on public.community_groups
  for select using (auth.role() = 'authenticated');

create policy "Allow authenticated creation of groups" on public.community_groups
  for insert with check (auth.uid() = created_by);

create policy "Allow creators to update their group" on public.community_groups
  for update using (auth.uid() = created_by);

create policy "Allow creators to delete their group" on public.community_groups
  for delete using (auth.uid() = created_by);

-- --- POLITIQUES GROUP MEMBERS ---
create policy "Allow authenticated read of memberships" on public.group_members
  for select using (auth.role() = 'authenticated');

create policy "Allow users to join a group" on public.group_members
  for insert with check (auth.uid() = user_id);

create policy "Allow users to leave a group" on public.group_members
  for delete using (auth.uid() = user_id);

-- --- POLITIQUES BUDDIES ---
create policy "Users can view their own buddies" on public.buddies
  for select using (auth.uid() = user1_id or auth.uid() = user2_id);

create policy "Users can create buddy pairs" on public.buddies
  for insert with check (auth.uid() = user1_id or auth.uid() = user2_id);

create policy "Users can update their buddy stats" on public.buddies
  for update using (auth.uid() = user1_id or auth.uid() = user2_id);

-- --- POLITIQUES CHAT MESSAGES (Hautement sécurisé) ---
create policy "Allow reading messages if member of group or buddy" on public.chat_messages
  for select using (
    exists (
      select 1 from public.group_members 
      where public.group_members.group_id = public.chat_messages.room_id 
        and public.group_members.user_id = auth.uid()
    ) or exists (
      select 1 from public.buddies 
      where public.buddies.id = public.chat_messages.room_id 
        and (public.buddies.user1_id = auth.uid() or public.buddies.user2_id = auth.uid())
    )
  );

create policy "Allow inserting messages if sender and room member" on public.chat_messages
  for insert with check (
    auth.uid() = sender_id and (
      exists (
        select 1 from public.group_members 
        where public.group_members.group_id = public.chat_messages.room_id 
          and public.group_members.user_id = auth.uid()
      ) or exists (
        select 1 from public.buddies 
        where public.buddies.id = public.chat_messages.room_id 
          and (public.buddies.user1_id = auth.uid() or public.buddies.user2_id = auth.uid())
      )
    )
  );

-- ==========================================
-- 4. DÉCLENCHEURS AUTOMATIQUES (TRIGGERS)
-- ==========================================

-- Déclencheur pour créer automatiquement un profil à l'inscription de l'utilisateur
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, name, avatar_seed, archetype, domain)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'name', 'Voyageur'),
    coalesce(new.raw_user_meta_data->>'avatar_seed', 'default'),
    'Voyageur',
    'priere'
  );
  return new;
end;
$$ language plpgsql security definer;

-- Lie le déclencheur à la table auth.users
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
