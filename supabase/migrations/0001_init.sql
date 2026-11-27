-- Safeer Travel — initial schema (Supabase / PostgreSQL)
-- Run: supabase db push   (or paste into the SQL editor)

create extension if not exists "pgcrypto";

-- ───────────────────────── Users & roles ─────────────────────────
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  whatsapp text,
  role text not null default 'customer' check (role in ('customer','staff','admin','company')),
  created_at timestamptz not null default now()
);

create or replace function public.is_staff() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role in ('staff','admin'));
$$;

create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name) values (new.id, new.raw_user_meta_data->>'full_name');
  return new;
end; $$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- ───────────────────────── Companies ─────────────────────────
create table public.companies (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  city text, country text,
  specialties text[] not null default '{}',
  verification text not null default 'none' check (verification in ('none','verified','gold')),
  whatsapp text, email text,
  lat double precision, lng double precision,
  created_at timestamptz not null default now()
);

-- ───────────────────────── Offers ─────────────────────────
create table public.offers (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  destination text not null,
  country text not null,
  trip_type text not null,
  nights int not null,
  is_safeer boolean not null default false,          -- Safeer's own offer → price is public
  company_id uuid references public.companies(id),
  price_per_person numeric(12,2),                     -- partner prices stay internal
  currency text not null default 'USD',
  highlights text[] not null default '{}',
  includes text[] not null default '{}',
  excludes text[] not null default '{}',
  itinerary jsonb not null default '[]',
  cover_color text not null default '#0A2540',
  cover_image text,
  published boolean not null default false,
  sort int not null default 100,
  created_at timestamptz not null default now()
);

-- Public view: hides partner prices (business rule: only Safeer offers show a price).
-- Runs with the owner's rights (not the caller's), so the public never touches the base table.
create view public.offers_public as
select o.id, o.slug, o.title, o.destination, o.country, o.trip_type, o.nights, o.is_safeer,
       case when o.is_safeer then o.price_per_person else null end as price_per_person,
       o.currency, o.highlights, o.includes, o.excludes, o.itinerary, o.cover_color, o.cover_image,
       o.published, o.sort, c.name as company_name
from public.offers o left join public.companies c on c.id = o.company_id
where o.published;
grant select on public.offers_public to anon, authenticated;

-- ───────────────────────── Trip requests & plans ─────────────────────────
create table public.trip_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  user_id uuid references auth.users(id),
  name text not null,
  whatsapp text not null,
  destination text not null,
  start_date date,
  days int,
  flexible boolean not null default false,
  adults int not null default 1,
  children int not null default 0,
  infants int not null default 0,
  trip_types text[] not null default '{}',
  budget_level text not null default 'mid' check (budget_level in ('economy','mid','comfort')),
  budget_note text,
  notes text,
  offer_slug text,
  consent boolean not null default false,
  status text not null default 'new'
    check (status in ('new','drafting','sent','approved','changes_requested','booked','cancelled'))
);

create table public.plans (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null references public.trip_requests(id) on delete cascade,
  public_token text unique not null default encode(gen_random_bytes(12), 'hex'),
  title text not null default '',
  summary text not null default '',
  days jsonb not null default '[]',           -- [{day,title,items:[{time,title,note}]}]
  costs jsonb not null default '[]',          -- [{label,amount}]  (shown to the customer only via their link)
  internal_notes text,                        -- staff only
  ai_generated boolean not null default false,-- internal flag, never shown publicly
  currency text not null default 'USD',
  status text not null default 'drafting'
    check (status in ('drafting','sent','approved','changes_requested','booked','cancelled')),
  sent_at timestamptz,
  customer_response text check (customer_response in ('approved','changes')),
  responded_at timestamptz,
  updated_at timestamptz not null default now()
);
create unique index plans_request_idx on public.plans(request_id);

create table public.whatsapp_messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  direction text not null check (direction in ('in','out')),
  phone text not null,
  request_id uuid references public.trip_requests(id) on delete set null,
  wa_message_id text,
  body jsonb not null
);

-- ───────────────────────── Bookings ─────────────────────────
create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  code text unique not null default ('SF-' || to_char(now(),'YY') || lpad((floor(random()*100000))::text,5,'0')),
  user_id uuid references auth.users(id),
  request_id uuid references public.trip_requests(id),
  offer_id uuid references public.offers(id),
  title text not null,
  start_date date,
  travellers int not null default 1,
  total numeric(12,2),
  currency text not null default 'USD',
  status text not null default 'pending_payment'
    check (status in ('pending_payment','confirmed','completed','cancelled')),
  created_at timestamptz not null default now()
);

-- ───────────────────────── Events ─────────────────────────
create table public.events (
  id uuid primary key default gen_random_uuid(),
  name text not null, sector text not null, city text, country text,
  starts_on date not null, ends_on date, url text, description text,
  published boolean not null default true
);
create table public.event_reminders (
  user_id uuid references auth.users(id) on delete cascade,
  event_id uuid references public.events(id) on delete cascade,
  primary key (user_id, event_id)
);

-- ───────────────────────── Groups ─────────────────────────
create table public.groups (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  invite_code text unique not null default upper(substr(encode(gen_random_bytes(4),'hex'),1,7)),
  booking_id uuid references public.bookings(id),
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);
create table public.group_members (
  group_id uuid references public.groups(id) on delete cascade,
  user_id uuid references auth.users(id) on delete cascade,
  paid boolean not null default false,
  primary key (group_id, user_id)
);
create table public.group_messages (
  id bigserial primary key,
  group_id uuid references public.groups(id) on delete cascade,
  user_id uuid references auth.users(id),
  body text not null,
  created_at timestamptz not null default now()
);

-- ───────────────────────── Accounting (internal) ─────────────────────────
create table public.parties (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('client','supplier')),
  name text not null, phone text, email text, created_at timestamptz not null default now()
);
create table public.invoices (
  id uuid primary key default gen_random_uuid(),
  number text unique not null,
  kind text not null default 'invoice' check (kind in ('invoice','quote')),
  party_id uuid references public.parties(id),
  booking_id uuid references public.bookings(id),
  issued_on date not null default current_date,
  due_on date,
  currency text not null default 'USD',
  lines jsonb not null default '[]',   -- [{label, qty, unit_price, vat_rate}]
  subtotal numeric(12,2) not null default 0,
  vat numeric(12,2) not null default 0,
  total numeric(12,2) not null default 0,
  status text not null default 'unpaid' check (status in ('draft','unpaid','paid','overdue','void'))
);
create table public.ledger (
  id uuid primary key default gen_random_uuid(),
  occurred_on date not null default current_date,
  kind text not null check (kind in ('income','expense')),
  category text not null,
  amount numeric(12,2) not null,
  currency text not null default 'USD',
  party_id uuid references public.parties(id),
  invoice_id uuid references public.invoices(id),
  note text
);

-- ───────────────────────── Row Level Security ─────────────────────────
alter table public.profiles enable row level security;
alter table public.companies enable row level security;
alter table public.offers enable row level security;
alter table public.trip_requests enable row level security;
alter table public.plans enable row level security;
alter table public.whatsapp_messages enable row level security;
alter table public.bookings enable row level security;
alter table public.events enable row level security;
alter table public.event_reminders enable row level security;
alter table public.groups enable row level security;
alter table public.group_members enable row level security;
alter table public.group_messages enable row level security;
alter table public.parties enable row level security;
alter table public.invoices enable row level security;
alter table public.ledger enable row level security;

create policy "own profile" on public.profiles for select using (id = auth.uid() or public.is_staff());
create policy "update own profile" on public.profiles for update using (id = auth.uid());

create policy "companies public read" on public.companies for select using (true);
create policy "companies staff write" on public.companies for all using (public.is_staff()) with check (public.is_staff());

-- Offers: base table is staff-only (it holds partner prices). The public reads offers_public.
create policy "offers staff" on public.offers for all using (public.is_staff()) with check (public.is_staff());

-- Trip requests are inserted by the server (service role). Customers can read their own.
create policy "requests own read" on public.trip_requests for select using (user_id = auth.uid() or public.is_staff());
create policy "requests staff write" on public.trip_requests for all using (public.is_staff()) with check (public.is_staff());

-- Plans: staff only. Customers view theirs through /p/[token], served by the server with the service role.
create policy "plans staff" on public.plans for all using (public.is_staff()) with check (public.is_staff());
create policy "wa staff" on public.whatsapp_messages for all using (public.is_staff()) with check (public.is_staff());

create policy "bookings own" on public.bookings for select using (user_id = auth.uid() or public.is_staff());
create policy "bookings staff" on public.bookings for all using (public.is_staff()) with check (public.is_staff());

create policy "events read" on public.events for select using (published or public.is_staff());
create policy "events staff" on public.events for all using (public.is_staff()) with check (public.is_staff());
create policy "reminders own" on public.event_reminders for all using (user_id = auth.uid()) with check (user_id = auth.uid());

create or replace function public.is_group_member(gid uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.group_members where group_id = gid and user_id = auth.uid());
$$;
create policy "groups members read" on public.groups for select using (public.is_staff() or public.is_group_member(id));
create policy "members read" on public.group_members for select using (public.is_staff() or public.is_group_member(group_id));
create policy "messages members read" on public.group_messages for select using (public.is_group_member(group_id));
create policy "messages members write" on public.group_messages for insert
  with check (user_id = auth.uid() and public.is_group_member(group_id));

create policy "parties staff" on public.parties for all using (public.is_staff()) with check (public.is_staff());
create policy "invoices staff" on public.invoices for all using (public.is_staff()) with check (public.is_staff());
create policy "ledger staff" on public.ledger for all using (public.is_staff()) with check (public.is_staff());

-- Realtime for group chat
alter publication supabase_realtime add table public.group_messages;
