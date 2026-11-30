create table if not exists public.enquiries(
 id uuid primary key default gen_random_uuid(), created_at timestamptz default now(),
 name text not null, phone text not null, email text, requirement text not null, message text, location text);
alter table public.enquiries enable row level security;
create policy "public can insert enquiries" on public.enquiries for insert to anon with check (true);
