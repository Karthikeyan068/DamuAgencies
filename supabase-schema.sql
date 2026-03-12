-- ============================================================
-- DAMU AGENCIES — SUPABASE SCHEMA
-- Run this SQL in your Supabase Dashboard → SQL Editor
-- ============================================================

-- 1. PROFILES TABLE (extends Supabase Auth)
-- Automatically creates a profile when a user signs up
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text,
  company text,
  phone text,
  role text default 'user' check (role in ('user', 'admin')),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Enable Row Level Security
alter table public.profiles enable row level security;

-- Users can read their own profile
create policy "Users can read own profile"
  on public.profiles for select
  using (auth.uid() = id);

-- Users can update their own profile
create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- Admins can read all profiles
create policy "Admins can read all profiles"
  on public.profiles for select
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, new.raw_user_meta_data ->> 'full_name');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();


-- 2. CATEGORIES TABLE
create table public.categories (
  id text primary key,
  name text not null,
  sort_order int default 0,
  created_at timestamptz default now()
);

alter table public.categories enable row level security;

-- Anyone can read categories
create policy "Anyone can read categories"
  on public.categories for select
  using (true);

-- Only admins can modify categories
create policy "Admins can manage categories"
  on public.categories for all
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- Seed default categories
insert into public.categories (id, name, sort_order) values
  ('moisture-meters', 'Moisture Meters', 1),
  ('testing-machines', 'Testing Machines', 2),
  ('industrial-equipment', 'Industrial Equipment', 3);


-- 3. PRODUCTS TABLE
create table public.products (
  id uuid default gen_random_uuid() primary key,
  slug text unique not null,
  name text not null,
  short_description text,
  description text,
  category_id text references public.categories(id),
  is_available boolean default true,
  is_visible boolean default true,
  image_url text,
  model_url text,
  specifications jsonb default '{}',
  sort_order int default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.products enable row level security;

-- Anyone can read visible products
create policy "Anyone can read visible products"
  on public.products for select
  using (is_visible = true);

-- Admins can do everything with products
create policy "Admins can manage products"
  on public.products for all
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );


-- 4. INQUIRIES TABLE
create table public.inquiries (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id),
  product_id uuid references public.products(id),
  name text not null,
  email text not null,
  phone text,
  message text,
  status text default 'new' check (status in ('new', 'contacted', 'resolved', 'archived')),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.inquiries enable row level security;

-- Users can read their own inquiries
create policy "Users can read own inquiries"
  on public.inquiries for select
  using (auth.uid() = user_id);

-- Anyone can create an inquiry (even non-logged-in via contact form)
create policy "Anyone can create inquiries"
  on public.inquiries for insert
  with check (true);

-- Admins can read and update all inquiries
create policy "Admins can manage inquiries"
  on public.inquiries for all
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );


-- 5. STORAGE BUCKET for product images
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true);

-- Anyone can read product images
create policy "Public read product images"
  on storage.objects for select
  using (bucket_id = 'product-images');

-- Only admins can upload/delete product images
create policy "Admins can upload product images"
  on storage.objects for insert
  with check (
    bucket_id = 'product-images'
    and exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

create policy "Admins can delete product images"
  on storage.objects for delete
  using (
    bucket_id = 'product-images'
    and exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );


-- 6. SEED PRODUCTS (your existing 12 products)
-- Uses the local image paths from public/images/products/
insert into public.products (slug, name, short_description, description, category_id, is_available, is_visible, image_url, model_url, specifications) values
(
  'grain-moisture-meter-lds1g',
  'Grain Moisture Meter LDS-1G',
  'Advanced digital moisture measurement for grains, seeds, and cereals with high accuracy and portable design.',
  'The LDS-1G Grain Moisture Meter is a versatile handheld instrument designed for rapid moisture measurement across a wide range of grains and seeds. Featuring a precision sensor and digital display, it allows farmers, millers, and quality inspectors to instantly determine moisture content in wheat, rice, corn, barley, soybeans, and many other crops. Its lightweight, funnel-type design makes it easy to use in the field or warehouse. The large LCD screen provides clear readings even in low-light conditions.',
  'moisture-meters', true, true,
  '/images/products/Grain-Moisture-Meter-LDS1G.jpg',
  '/models/chinese.glb',
  '{"Accuracy": "±0.5%", "Moisture Range": "3% - 35%", "Display": "Digital LCD", "Power": "4x AA Batteries", "Weight": "1.2 kg", "Grain Types": "25+ varieties", "Response Time": "< 10 seconds"}'
),
(
  'gmt-8168-moisture-meter',
  'GMT-8168 Moisture Meter',
  'Taiwan-made precision moisture analyzer with cup-type sample loading for laboratory and field grain testing.',
  'The GMT-8168 is a high-precision moisture meter manufactured by Taiwan Kaite Technology. It features a unique cup-type sample loading system for consistent and repeatable measurements. The instrument is widely used in rice mills, grain storage facilities, and agricultural research labs. Its robust construction and reliable calibration make it the preferred choice for professional grain moisture analysis across Asia.',
  'moisture-meters', true, true,
  '/images/products/gmt-taiwan-moisture-meter.jpg',
  null,
  '{"Model": "8168", "Accuracy": "±0.2%", "Moisture Range": "2% - 45%", "Display": "Digital LCD", "Power": "AC 220V / Battery", "Weight": "3.5 kg", "Origin": "Taiwan"}'
),
(
  'digital-grain-moisture-meter',
  'Digital Grain Moisture Meter OGA',
  'Compact digital grain moisture meter with one-touch operation for quick and accurate field testing.',
  'The OGA Digital Grain Moisture Meter is a compact, user-friendly instrument designed for rapid moisture measurement in the field. Its one-touch operation and instant digital display make it ideal for farmers and traders who need quick, reliable moisture readings.',
  'moisture-meters', true, true,
  '/images/products/digital-grain-moisture-meter.jpg',
  null,
  '{"Accuracy": "±0.5%", "Moisture Range": "5% - 40%", "Display": "Blue LCD", "Power": "DC 9V Battery", "Weight": "0.8 kg", "Functions": "Average, Select, Measure"}'
),
(
  'whiteness-meter',
  'Digital Whiteness Meter',
  'Precision whiteness testing instrument for rice, flour, starch, and other processed grains with digital readout.',
  'The Digital Whiteness Meter is a high-accuracy instrument designed for measuring the whiteness and color characteristics of rice, flour, starch, paper, and other materials.',
  'testing-machines', true, true,
  '/images/products/whiteness-meter.jpg',
  null,
  '{"Measurement Range": "0 - 120", "Resolution": "0.1", "Repeatability": "±0.2", "Light Source": "LED", "Display": "Blue LCD", "Power": "Rechargeable Battery", "Weight": "1.5 kg"}'
),
(
  'insize-grain-caliper',
  'Insize Grain Caliper',
  'Precision dial thickness gauge for measuring grain, seed, and material thickness with 0.1mm resolution.',
  'The Insize Grain Caliper is a precision analog thickness gauge used for measuring the thickness of grains, seeds, paper, leather, and other thin materials.',
  'testing-machines', true, true,
  '/images/products/insize-grain-caliper-500x500.jpg',
  null,
  '{"Range": "0 - 10mm", "Resolution": "0.1mm", "Type": "Dial Thickness Gauge", "Brand": "Insize", "Application": "Grain, Seed, Paper", "Weight": "0.3 kg"}'
),
(
  'lab-rice-length-grader',
  'Lab Rice Length Grader',
  'Digital laboratory rice length grading and separation machine for quality analysis and classification.',
  'The Lab Rice Length Grader (FQS-130 model) is a precision laboratory instrument used for grading and separating rice by kernel length.',
  'testing-machines', true, true,
  '/images/products/Lab-Rice-Length-Grader.jpg',
  null,
  '{"Model": "FQS-130", "Power": "AC 220V", "Motor": "0.25 kW", "Capacity": "130g per batch", "Grading": "By kernel length", "Weight": "15 kg"}'
),
(
  'lab-rice-husker',
  'Lab Rice Husker PSI',
  'Heavy-duty laboratory rice husking machine with motor-driven operation for small-batch paddy processing.',
  'The PSI Lab Rice Husker is a robust laboratory-scale rice husking machine designed for small-batch paddy processing and quality analysis.',
  'industrial-equipment', true, true,
  '/images/products/lab-rice-husker-500x500.jpg',
  null,
  '{"Brand": "PSI", "Power": "AC 220V / 50Hz", "Motor": "0.5 HP", "Capacity": "500g per batch", "Output": "Brown Rice", "Weight": "45 kg"}'
),
(
  'mini-rice-mill-ltjm-2099',
  'Mini Rice Mill LTJM-2099',
  'Compact lab-scale rice milling machine for research and quality testing with precision polishing.',
  'The LTJM-2099 Mini Rice Mill is a compact, laboratory-scale rice milling machine designed for research, quality testing, and small-batch rice processing.',
  'industrial-equipment', true, true,
  '/images/products/lab-scale-mini-rice-mill-ltjm-2099-1000x1000.jpg',
  null,
  '{"Model": "LTJM-2099", "Power": "AC 220V", "Capacity": "200g per batch", "Functions": "Husking + Polishing", "Display": "Digital Control Panel", "Weight": "25 kg"}'
),
(
  'rice-lab-polisher',
  'Rice Lab Polisher',
  'Laboratory rice polishing machine with timer control for producing polished white rice from brown rice samples.',
  'The Rice Lab Polisher is a precision laboratory instrument designed for polishing brown rice to white rice for quality analysis and testing.',
  'industrial-equipment', true, true,
  '/images/products/rice-lab-polisher.jpg',
  null,
  '{"Power": "AC 220V / 50Hz", "Motor": "0.37 kW", "Timer": "Digital, 0-99 seconds", "Capacity": "200g per batch", "Polishing Degree": "Adjustable", "Weight": "35 kg"}'
),
(
  'seed-grader-paddy-cleaner',
  'Seed Grader & Paddy Cleaner',
  'Heavy-duty laboratory seed grading machine with multiple sieves for seed cleaning, sorting, and classification.',
  'The Indosaw Seed Grader Lab Model is a heavy-duty laboratory seed grading and cleaning machine designed for sorting and classifying seeds by size.',
  'industrial-equipment', true, true,
  '/images/products/seed-grader-paddy-cleaner-6707.jpg',
  null,
  '{"Brand": "Indosaw", "Type": "Lab Model Seed Grader", "Power": "AC 220V", "Motor": "0.25 HP", "Sieves": "Multiple interchangeable", "Construction": "Teak Wood + Metal", "Weight": "55 kg"}'
),
(
  'laboratory-husker',
  'Laboratory Rice Husker',
  'Standard laboratory rice husking and shelling machine for paddy research and quality control applications.',
  'The Laboratory Rice Husker is a standard testing instrument for rice huller performance evaluation and paddy quality analysis.',
  'industrial-equipment', false, true,
  '/images/products/laboratory-husker.jpg',
  null,
  '{"Type": "Laboratory Husker", "Power": "AC 220V", "Capacity": "300g per batch", "Application": "Paddy Research & QC", "Weight": "40 kg"}'
),
(
  'infrared-thermometer-ts-a1',
  'Infrared Thermometer TS-A1',
  'Non-contact infrared thermometer with instant digital readout for body temperature and surface measurement.',
  'The TS-A1 Infrared Thermometer is a non-contact measurement device designed for quick and accurate temperature readings.',
  'testing-machines', true, true,
  '/images/products/infrared-thermometer.jpg',
  null,
  '{"Model": "TS-A1", "Range": "32°C - 42.9°C (Body)", "Accuracy": "±0.2°C", "Display": "LCD with Backlight", "Response Time": "< 1 second", "Power": "2x AAA Batteries", "Weight": "0.15 kg"}'
);


-- 7. MAKE YOURSELF AN ADMIN
-- After signing up, run this to make your account an admin:
-- UPDATE public.profiles SET role = 'admin' WHERE id = '<your-user-uuid>';
