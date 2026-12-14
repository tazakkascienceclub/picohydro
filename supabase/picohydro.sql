-- Skema backend picohydro.scientaz.id. Sudah diterapkan ke proyek Supabase "Website science"
-- (ref rxfmwgubbmwlyxeefbdk) sebagai migrasi "picohydro_backend". File ini sebagai catatan/cadangan.

create table if not exists public.picohydro_testimoni (
  id         bigint generated always as identity primary key,
  nama       text not null check (char_length(btrim(nama)) between 2 and 60),
  peran      text check (peran is null or char_length(peran) <= 60),
  pesan      text not null check (char_length(btrim(pesan)) between 10 and 600),
  bahasa     text not null default 'id' check (bahasa in ('id','en','ar')),
  status     text not null default 'menunggu' check (status in ('menunggu','disetujui','ditolak')),
  created_at timestamptz not null default now()
);
create index if not exists picohydro_testimoni_status_idx on public.picohydro_testimoni (status, created_at desc);
alter table public.picohydro_testimoni enable row level security;
create policy "picohydro testimoni disetujui dibaca publik" on public.picohydro_testimoni
  for select to anon, authenticated using (status = 'disetujui');
create policy "picohydro testimoni kirim sebagai menunggu" on public.picohydro_testimoni
  for insert to anon, authenticated with check (status = 'menunggu');
revoke all on public.picohydro_testimoni from anon, authenticated;
grant select (id, nama, peran, pesan, bahasa, created_at) on public.picohydro_testimoni to anon, authenticated;
grant insert (nama, peran, pesan, bahasa) on public.picohydro_testimoni to anon, authenticated;

create table if not exists public.picohydro_skenario (
  id         bigint generated always as identity primary key,
  nama       text not null check (char_length(btrim(nama)) between 2 and 60),
  lokasi     text check (lokasi is null or char_length(lokasi) <= 80),
  debit_lps  numeric(4,2) not null check (debit_lps between 0.5 and 2.5),
  head_m     numeric(4,1) not null check (head_m between 3 and 15),
  jam_aliran numeric(4,1) not null check (jam_aliran between 0 and 24),
  mode_eff   text not null check (mode_eff in ('measured','design','custom')),
  eff_persen numeric(4,1) not null check (eff_persen between 10 and 90),
  energi_wh_hari numeric(8,1) not null check (energi_wh_hari between 0 and 100000),
  tampil     boolean not null default true,
  created_at timestamptz not null default now()
);
create index if not exists picohydro_skenario_tampil_idx on public.picohydro_skenario (tampil, created_at desc);
alter table public.picohydro_skenario enable row level security;
create policy "picohydro skenario tampil dibaca publik" on public.picohydro_skenario
  for select to anon, authenticated using (tampil);
create policy "picohydro skenario kirim" on public.picohydro_skenario
  for insert to anon, authenticated with check (tampil);
revoke all on public.picohydro_skenario from anon, authenticated;
grant select (id, nama, lokasi, debit_lps, head_m, jam_aliran, mode_eff, eff_persen, energi_wh_hari, created_at) on public.picohydro_skenario to anon, authenticated;
grant insert (nama, lokasi, debit_lps, head_m, jam_aliran, mode_eff, eff_persen, energi_wh_hari) on public.picohydro_skenario to anon, authenticated;

-- Rem spam: maks. 20 kiriman per tabel per 10 menit.
create or replace function public.picohydro_batas_kiriman()
returns trigger language plpgsql security definer set search_path = '' as $$
declare n int;
begin
  execute format('select count(*) from public.%I where created_at > now() - interval ''10 minutes''', tg_table_name) into n;
  if n >= 20 then
    raise exception 'Terlalu banyak kiriman, coba lagi beberapa menit lagi' using errcode = 'P0001';
  end if;
  return new;
end $$;
revoke all on function public.picohydro_batas_kiriman() from public, anon, authenticated;
create trigger picohydro_testimoni_batas before insert on public.picohydro_testimoni
  for each row execute function public.picohydro_batas_kiriman();
create trigger picohydro_skenario_batas before insert on public.picohydro_skenario
  for each row execute function public.picohydro_batas_kiriman();

-- Buku tamu desain "Voltage Team" (migrasi "picohydro_bukutamu", 14 Des 2026). Kiriman langsung tampil.
create table public.picohydro_bukutamu (
  id         bigint generated always as identity primary key,
  nama       text not null check (char_length(btrim(nama)) between 1 and 30),
  asal       text check (asal is null or char_length(asal) <= 40),
  nilai      smallint not null check (nilai between 1 and 5),
  favorit    text check (favorit is null or favorit in ('Pembukaan','Demo','Dashboard','Reservoir Pintar','Kuis','Kalkulator','Tanya Volty')),
  pesan      text check (pesan is null or char_length(pesan) <= 220),
  tampil     boolean not null default true,
  created_at timestamptz not null default now()
);
create index picohydro_bukutamu_tampil_idx on public.picohydro_bukutamu (tampil, created_at desc);
alter table public.picohydro_bukutamu enable row level security;
create policy "picohydro bukutamu tampil dibaca publik" on public.picohydro_bukutamu
  for select to anon, authenticated using (tampil);
create policy "picohydro bukutamu kirim langsung tampil" on public.picohydro_bukutamu
  for insert to anon, authenticated with check (tampil);
revoke all on public.picohydro_bukutamu from anon, authenticated;
grant select (id, nama, asal, nilai, favorit, pesan, created_at) on public.picohydro_bukutamu to anon, authenticated;
grant insert (nama, asal, nilai, favorit, pesan) on public.picohydro_bukutamu to anon, authenticated;

-- Rem spam buku tamu: maks. 120 kiriman per 10 menit (longgar untuk keramaian pameran).
create or replace function public.picohydro_batas_bukutamu()
returns trigger language plpgsql security definer set search_path = '' as $$
declare n int;
begin
  select count(*) into n from public.picohydro_bukutamu where created_at > now() - interval '10 minutes';
  if n >= 120 then
    raise exception 'Terlalu banyak kiriman, coba lagi beberapa menit lagi' using errcode = 'P0001';
  end if;
  return new;
end $$;
revoke all on function public.picohydro_batas_bukutamu() from public, anon, authenticated;
create trigger picohydro_bukutamu_batas before insert on public.picohydro_bukutamu
  for each row execute function public.picohydro_batas_bukutamu();
