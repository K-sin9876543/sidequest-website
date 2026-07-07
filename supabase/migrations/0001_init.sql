-- SideQuest form submission tables.
-- Run this once in the Supabase SQL Editor (or via `supabase db push`).

create extension if not exists pgcrypto;

create table if not exists public.email_signups (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  school text not null,
  phone text,
  email text not null,
  instagram text,
  created_at timestamptz not null default now()
);

create table if not exists public.chapter_applications (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  school text not null,
  year text,
  instagram text,
  phone text,
  email text not null,
  involvement text,
  experience text,
  why text,
  has_team text,
  created_at timestamptz not null default now()
);

create table if not exists public.team_applications (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  school text not null,
  year text,
  role text not null,
  instagram text,
  phone text,
  email text not null,
  experience text,
  availability text,
  why text,
  portfolio_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  instagram text,
  reason text not null,
  message text not null,
  created_at timestamptz not null default now()
);

-- RLS is enabled with no policies: the anon/public key can't read or write
-- these tables at all. Only the service_role key (used server-side in our
-- Server Actions) can touch them, since it bypasses RLS entirely.
alter table public.email_signups enable row level security;
alter table public.chapter_applications enable row level security;
alter table public.team_applications enable row level security;
alter table public.contact_messages enable row level security;
