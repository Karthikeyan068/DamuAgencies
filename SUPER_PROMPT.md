# DAMU AGENCIES — COMPLETE PROJECT SPECIFICATION (SUPER PROMPT)

> **Purpose**: This document is the single source of truth for building the Damu Agencies website. Any AI, developer, or tool reading this should be able to understand every aspect of the project — what it is, how it looks, how it works, and how to build it — without any additional context.

---

## 1. PROJECT OVERVIEW

**Damu Agencies** is a real industrial company based in **Coimbatore, Tamil Nadu, India**, established in **1993** by **Mr. P. Damodaran**. They sell precision industrial and agricultural equipment: moisture meters, universal testing machines, hardness testers, weighing scales, seed counters, and bag sewing machines. Their customers include farmers, rice mills, manufacturing plants, and quality testing labs across India.

This is their **official company website**. It is **NOT an e-commerce store**. There is no cart, no checkout, no payment gateway. It is an **inquiry-based product showcase**:
- Customers browse the product catalog
- They click "I'm Interested" on a product
- An inquiry is saved to the database
- The admin follows up offline via phone or email

The website also features **interactive 3D product models** (`.glb` format) that users can rotate, zoom, and inspect — and on supported devices, view in Augmented Reality (AR).

---

## 2. TECH STACK (NON-NEGOTIABLE)

| Layer | Technology | Notes |
|---|---|---|
| **Framework** | Next.js 16 (App Router) | React 19, Server & Client Components |
| **Styling** | CSS Modules + Global CSS Variables | Each component/page gets its own `.module.css` file |
| **Database** | Supabase (PostgreSQL) | Tables: `users`, `products`, `interested_products` |
| **Authentication** | Supabase Auth | Email + password, email verification |
| **3D Rendering** | `@google/model-viewer` web component | For `.glb` model display + AR support |
| **Animations** | Framer Motion | Scroll-triggered fade-in with blur effects |
| **Fonts** | Inter (headings), JetBrains Mono (technical labels) | Load via Google Fonts or `next/font` |
| **Language** | JavaScript only | **Do NOT use TypeScript** |
| **Deployment** | Local dev (`npm run dev`) | Not yet deployed |

### Hard Constraints
- **Do NOT convert to TypeScript**
- **Do NOT change the folder structure** (described below)
- **Do NOT add e-commerce features** (no cart, no checkout, no payments)
- **Do NOT use Tailwind CSS** — use CSS Modules exclusively
- **Max container width**: 1280px, centered
- **Spacing system**: 8px grid (4, 8, 12, 16, 24, 32, 48, 64, 80, 96, 128px)
- **Section padding**: 96px vertical padding
- **Graceful degradation**: If Supabase is not connected, everything still works with hardcoded demo data

---

## 3. DESIGN SYSTEM — "CINEMATIC INDUSTRIAL"

The UI should feel like a high-end industrial control interface — minimal, bold, technical, and cinematic.

**Design references:** Tesla UI · Stripe dashboard · Linear.app · Cyberpunk engineering terminals · Industrial control panels

**Focus on:** strong contrast · dramatic typography · subtle motion · precision spacing · technical aesthetics

### 3.1 Color Palette

| Token | Value | Usage |
|---|---|---|
| `--color-primary` | `#e11d48` (Red) | CTAs, accents, highlights, active states |
| `--color-bg` | `#000000` (Black) | Page backgrounds |
| `--color-surface` | `#0a0a0a` | Cards, panels, elevated surfaces |
| `--color-surface-hover` | `#111111` | Card hover states |
| `--color-border` | `#1a1a1a` | Subtle borders on cards |
| `--color-text-primary` | `#ffffff` (White) | Headlines, primary text |
| `--color-text-secondary` | `#a0a0a0` | Descriptions, secondary text |
| `--color-text-muted` | `#666666` | Tertiary labels, metadata |
| `--color-success` | `#22c55e` | "Available" badges |
| `--color-danger` | `#ef4444` | "Unavailable" badges, destructive actions |

#### ⭐ PREMIUM — Gradient Accents

To create depth and cinematic lighting:

```css
--gradient-surface: linear-gradient(180deg, #0a0a0a, #050505);
--gradient-accent: linear-gradient(90deg, rgba(225,29,72,0), rgba(225,29,72,0.35), rgba(225,29,72,0));
```

Use gradients on: hero glow · card highlights · section separators

### 3.2 Typography

| Element | Font | Weight | Style |
|---|---|---|---|
| Headings (h1-h6) | Inter | 700-900 | Normal, uppercase for section titles |
| Body text | Inter | 400 | Normal |
| Technical labels | JetBrains Mono | 400-500 | Uppercase, letter-spacing: 2-3px, small font size |
| Monospace badges | JetBrains Mono | 500 | Used for category tags, stat labels |

#### ⭐ PREMIUM — Cinematic Headline Styling

Hero headings should feel dramatic:

```css
.hero-title {
  font-weight: 900;
  letter-spacing: -1px;
  line-height: 1.1;
}
```

Example headlines: `QUALITY DEFINED` / `INDUSTRIAL POWER`

### 3.3 Component Design Language

**Buttons:**
- Sharp corners (border-radius: 0 or 2px max) — NOT rounded pills
- Uppercase text, letter-spacing: 1-2px
- Primary: Red background, white text → on hover: white background, red text
- Secondary: Transparent background, white 1px border, white text → on hover: white fill, black text
- Padding: 14px 32px

**⭐ PREMIUM — Button Micro Interactions:**
```css
transition: transform 0.25s ease, background 0.25s ease, color 0.25s ease;
/* Hover: */
transform: translateY(-1px);
```
Buttons should have slight physics — a subtle lift on hover.

**Cards:**
- Background: `#0a0a0a`
- Border: 1px solid `#1a1a1a`
- Border-radius: 2px (barely rounded)
- On hover: a red accent line (3px) slides in from the left edge
- On hover: `transform: translateY(-2px)` — card lifts slightly

**⭐ PREMIUM — Soft Cinematic Card Shadow:**
```css
box-shadow: 0 10px 40px rgba(0,0,0,0.7);
```
Gives cards depth without breaking the dark aesthetic.

**Badges:**
- Only rounded element (border-radius: 999px) — exception to the sharp-corners rule
- Available: green bg, white text
- Unavailable: red bg, white text

### 3.4 Background

Pure black with a subtle technical engineering grid pattern overlay.

**⭐ PREMIUM — Blueprint Grid:**
```css
background-image:
  linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
  linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px);
background-size: 40px 40px;
```
Opacity must remain **extremely subtle** (~5%) — barely visible, adds texture without distraction.

### 3.5 Spacing System ⭐ PREMIUM

Premium interfaces rely on consistent whitespace. Whitespace creates a luxury feel.

**Section spacing (responsive):**

| Breakpoint | Padding |
|---|---|
| Desktop | `padding: 120px 0` |
| Tablet | `padding: 80px 0` |
| Mobile | `padding: 60px 0` |

**Element spacing:**

| Relationship | Gap |
|---|---|
| Headline → body text | 24px |
| Body text → buttons | 32px |
| Cards gap | 24px |
| Sections gap | 120px |

### 3.6 Animation Philosophy

Animations must feel **slow, cinematic, and deliberate**. Never flashy.

**Scroll reveal:**
```js
initial={{ opacity: 0, y: 30, filter: 'blur(8px)', scale: 0.98 }}
animate={{ opacity: 1, y: 0, filter: 'blur(0)', scale: 1 }}
```
- **Duration**: 0.6s – 0.8s, ease-out curve
- **Stagger**: 0.1s between items

**Hero logo**: Gentle floating animation (translateY oscillating ±10px, 4s infinite loop)

**⭐ PREMIUM — Hero Glow:**
```css
box-shadow: 0 0 60px rgba(225,29,72,0.25);
/* Animation: translateY ±10px, duration 4s, infinite loop */
```

**⭐ PREMIUM — Page Transitions:**
Use Framer Motion page fade: `opacity: 0 → 1`, `duration: 0.4s`. Makes the website feel app-like.

**⭐ PREMIUM — Section Dividers:**
Professional websites subtly divide sections. Use between hero, stats, and product sections:
```css
border-top: 1px solid #1a1a1a;
```

**⭐ PREMIUM — Skeleton Loading:**
For product grids and admin tables, show loading placeholders with `animate-pulse` CSS animation. Creates professional loading states.

---

## 4. PAGE-BY-PAGE SPECIFICATION

### 4.1 Header (Fixed, All Pages)

**Behavior:**
- Position: fixed, top: 0, full width, z-index: 1000
- **Before scroll**: Transparent background (hero shows through)
- **After scroll (>50px)**: Dark blurred glass effect (`background: rgba(0,0,0,0.85); backdrop-filter: blur(12px)`)
- Transition between states: smooth 0.3s

**Layout:**
- Left: Company logo (`logo.png`, links to `/`)
- Center: Nav links — Home, About, Products, Gallery, Blogs, Contact
- Right: Auth buttons
  - Logged out: "Login" (secondary) + "Sign Up" (primary)
  - Logged in: "Profile" + "Admin" (if admin role)
- Active nav link: Red color + subtle bottom border

**⭐ PREMIUM:**
- Header height: `72px`
- Nav link hover: `color: var(--color-primary)` (red)
- Active link: `border-bottom: 2px solid var(--color-primary)`

**Mobile (< 768px):**
- Hamburger icon on the right
- Opens a full-screen dark overlay with nav links stacked vertically, centered
- Close button (X) in top-right
- Smooth slide-down animation

### 4.2 Home Page (`/`)

This is the most important page. It must impress immediately. Multiple sections stacked vertically:

**Section 1: Hero (100vh height)**
- Full viewport height, dark background with subtle radial gradient
- Center: Company logo (`logo.png`) with floating animation + red glow
- Above logo: `"PRECISION ENGINEERING"` — JetBrains Mono, uppercase, red, small (12-14px), letter-spacing: 3px
- Below logo: Main headline: `"Quality Defined"` on line 1, `"Industrial Power"` on line 2 — massive text (clamp 48-80px), white, Inter 900
- Below headline: `"The Pinnacle of Industrial Measurement & Precision Since 1993"` — secondary text color, 18px
- Two buttons side by side:
  - "VIEW INVENTORY" → red primary button → links to `/products`
  - "GET TECHNICAL QUOTE" → white outline secondary button → links to `/contact`

**⭐ PREMIUM — Hero Background Gradient:**
```css
background: radial-gradient(circle at center, rgba(225,29,72,0.15), transparent 60%);
```
Adds cinematic lighting behind the hero content.

**Section 2: Stats Bar**
- 4-column grid (responsive: 2-col on tablet, 1-col on mobile)
- Each stat: Large red number (48px, Inter 800) + small uppercase monospace label below
- Stats:
  - `30+` — "Years Experience"
  - `500+` — "Clients Nationwide"
  - `100+` — "Product Range"
  - `24/7` — "Expert Support"
- Background: slightly lighter than black (`#050505`), bordered top and bottom with `#1a1a1a`

**Section 3: Core Verticals**
- Section title: `"Precision Solutions for Every Sector"` — centered, large
- 3 tall cards in a row (stack on mobile):
  1. 🌾 **Precision Agriculture** — "Advanced moisture analysis and seed processing technology for modern farming operations"
  2. 🏭 **Industrial Manufacturing** — "Heavy-duty testing machines and quality control equipment for production facilities"
  3. 🔬 **Scientific Research** — "Laboratory-grade precision instruments for research institutions and testing laboratories"
- Cards: Dark bg, emoji icon at top (large, 48px), title in white, description in secondary text
- Hover: Red gradient overlay from bottom (opacity 0.1), red left border slides in

**⭐ PREMIUM — Product Card Hover Overlay Gradient:**
```css
linear-gradient(to top, rgba(225,29,72,0.15), transparent)
```
Creates a premium cinematic lighting effect on hover.

**Section 4: Technical Excellence (Split Layout)**
- Left column (60%): 
  - Small red monospace label: `"ABOUT_DAMU_AGENCIES"`
  - Heading: `"Engineering Excellence Since 1993"`
  - Two paragraphs about the company's commitment to precision engineering
  - "Our Engineering Story" button → links to `/about`
- Right column (40%):
  - A decorative dark panel with scanline animation (horizontal lines scrolling down slowly)
  - Top-left corner: `"AUTO_SCAN_ACTIVE"` label in green monospace (purely decorative)
  - This is for atmosphere only — it mimics an industrial display terminal

**Section 5: Product Grid Preview (Bento Layout)**
- 3-column grid:
  - Left tile: Dark, `"SPEC_001"` label, thin border
  - Center tile: Large red background, `"FEATURED_TECH"` in white, prominent
  - Right tile: Dark, `"SPEC_002"` label, thin border
- Below the grid: "ALL PRODUCTS →" button → links to `/products`

**Section 6: Final CTA (Full-width Red Background)**
- Heading: `"Scale Your Operations."`
- Subtext: `"Connect with our technical team for custom industrial solutions"`
- Two buttons:
  - "CONTACT TECHNICAL DESK" → white button on red bg → links to `/contact`
  - "USER PORTAL" → white outline button → links to `/profile`

### 4.3 Products Page (`/products`)

**Layout: Sidebar + Content**

**Left Sidebar (250px, sticky):**
- **Category Filters** (radio or clickable list):
  - All Products
  - Moisture Meters
  - Testing Machines
  - Industrial Equipment
- **Availability Filters**:
  - All
  - Available Only
  - Unavailable
- Active filter: Red text, small red dot indicator

**Right Content Area:**
- Page title: `"Product Catalog"` with a small monospace subtitle: `"BROWSE_INVENTORY"`
- Product count: `"Showing X products"`
- Grid: 3 columns (2 on tablet, 1 on mobile)
- Each product card:
  - Product image/emoji at top (if image exists, show image; if `.glb` model exists, show a static thumbnail or auto-rotating 3D preview; fallback: emoji)
  - Availability badge (top-right corner): Green "Available" or Red "Unavailable"
  - Category name in small red monospace
  - Product name in white, bold
  - Short description in secondary text (2-3 lines, truncated with ellipsis)
  - Entire card is a link to `/products/[slug]`

**Data Source:** Fetch products from Supabase `products` table (only where `is_visible = true`). If Supabase is unavailable, show these hardcoded demo products:

```
1. Moisture Meter Pro X1 | moisture-meters | Available | "Advanced digital moisture measurement for grains and seeds with ±0.1% accuracy"
2. Moisture Meter Standard S2 | moisture-meters | Available | "Reliable moisture testing for agricultural produce with digital display"
3. Universal Testing Machine UTM-500 | testing-machines | Available | "500kN capacity universal testing machine for tensile, compression, and bending tests"
4. Hardness Tester HT-200 | testing-machines | Unavailable | "Digital Rockwell hardness tester for metals and alloys"
5. Industrial Weighing Scale IWS-1000 | industrial-equipment | Available | "High-precision industrial weighing scale with 1000kg capacity"
6. Bag Sewing Machine BSM-Pro | industrial-equipment | Available | "Heavy-duty portable bag closer for industrial packaging operations"
```

**Mobile:** Sidebar collapses into a horizontal scrollable filter bar at the top.

### 4.4 Product Detail Page (`/products/[slug]`)

**This is the key conversion page.**

**Layout:**
- Top section (split):
  - Left (50%): **3D Model Viewer** if `.glb` file exists, otherwise product image/emoji placeholder
    - Use `<model-viewer>` web component
    - Enable: `camera-controls`, `auto-rotate`, `ar` (for AR on supported devices)
    - Show "View in AR" button if AR is supported
    - Loading: Show a skeleton/spinner while model loads
  - Right (50%): Product info
    - Category badge (red monospace)
    - Product name (large heading)
    - Availability badge
    - Short description
    - **"I'M INTERESTED" button** (primary red, full width)
      - If logged in: Saves inquiry to `interested_products` table, shows success toast
      - If NOT logged in: Redirects to `/login` with return URL
    - **"DOWNLOAD SPEC SHEET" button** (secondary, optional — if PDF exists)

- Below (full width):
  - **Specifications table** — key-value pairs from `specifications` JSON column
    - Displayed as a two-column table with alternating row stripes (very subtle)
    - **⭐ PREMIUM — Specification Table Striping:**
      - Even rows: `background: #0a0a0a`
      - Odd rows: `background: #050505`
      - Improves readability while maintaining dark aesthetic
  - **Full description** — rendered as rich text/paragraphs

**Server Component** fetches product data. **Client Component** (`ProductDetailClient.jsx`) handles the "I'm Interested" button logic and 3D viewer interactivity.

### 4.5 About Page (`/about`)

- Hero section with `"ABOUT_US"` monospace label
- Heading: `"Our Legacy of Precision"`
- Company story (3-4 paragraphs about founding by Mr. P. Damodaran in 1993, growth, commitment to quality)
- Company logo with a `"30+ Years of Excellence"` badge
- **Mission & Vision** — two side-by-side cards:
  - Mission: `"To provide the most reliable and precise measurement solutions to industries across India"`
  - Vision: `"To become India's most trusted name in precision measurement and industrial equipment"`
- **Core Values** — 4-card grid:
  - ✅ Quality — `"Uncompromising standards in every product"`
  - 🤝 Trust — `"Building lasting relationships since 1993"`
  - 💡 Innovation — `"Embracing modern technology for better solutions"`
  - ⚡ Efficiency — `"Streamlined processes for faster delivery"`

### 4.6 Gallery Page (`/gallery`)

- Visual product grid (3-4 columns)
- Each item: Product image or 3D model thumbnail with product name overlay at the bottom
- Hover: Slight zoom effect + red overlay
- Clicking an item → links to `/products/[slug]`
- Essentially a visual, browse-friendly version of the products page

### 4.7 Blog Page (`/blogs`)

- Grid of blog cards (2-3 columns)
- Each card:
  - Tag/category label (red monospace)
  - Publication date (muted text)
  - Title (white, bold)
  - Excerpt (secondary text, 2-3 lines)
  - "Read More →" link (red)
- **Hardcoded articles** (for now):
  1. `"The Science of Moisture Testing"` — Tag: Technology — About precision in agricultural moisture measurement
  2. `"Choosing the Right Testing Machine"` — Tag: Guide — How to select UTMs for different applications
  3. `"Quality Control in Modern Manufacturing"` — Tag: Industry — Standards and best practices

- Blog detail pages (`/blogs/[slug]`) are **not yet implemented** — future feature.

### 4.8 Contact Page (`/contact`)

- **Contact Information:**
  - Address: `"123, Industrial Estate, Peelamedu, Coimbatore - 641004, Tamil Nadu, India"` (use actual address if provided)
  - Phone: `"+91 98765 43210"` (placeholder)
  - Email: `"info@damuagencies.com"` (placeholder)
- **Business Hours:**
  - Monday - Saturday: 9:00 AM - 6:00 PM
  - Sunday: Closed
- **Google Maps Embed:** `<iframe>` showing the Coimbatore office location
- **Buttons:** "Get Directions" (opens Google Maps in new tab), "View Larger Map"
- Layout: 2-column — info on left, map on right (stacks on mobile)

### 4.9 Login Page (`/login`)

- Centered card on dark background
- `"SYSTEM_ACCESS"` monospace label at top
- Heading: `"Sign In"`
- Form fields:
  - Email (text input)
  - Password (password input)
- "SIGN IN" button (primary red, full width)
- Below: `"Don't have an account?"` → link to `/signup`
- On success: Redirect to previous page (or `/` if none)
- On error: Show error message in red below the form
- Uses Supabase `signInWithPassword()`

### 4.10 Sign Up Page (`/signup`)

- Same centered card layout as login
- `"CREATE_ACCOUNT"` monospace label
- Heading: `"Sign Up"`
- Form fields:
  - Full Name
  - Email
  - Password
- "CREATE ACCOUNT" button (primary red, full width)
- Below: `"Already have an account?"` → link to `/login`
- On success: Show message `"Check your email for a verification link"` — do NOT auto-redirect
- Uses Supabase `signUp()` with `data: { full_name }` in metadata

### 4.11 Auth Callback (`/auth/callback/route.js`)

- This is a Next.js Route Handler (API route)
- When Supabase sends the user back after email verification, this route:
  1. Exchanges the auth code for a session
  2. Reads the user's metadata (full_name, email)
  3. Creates a row in the `users` table: `{ id: auth_user_id, email, full_name, role: 'user' }`
  4. Redirects to `/login` (or `/`)

### 4.12 Profile Page (`/profile`) — Protected

- Requires authentication (redirect to `/login` if not logged in)
- User avatar (circle with initials, red background)
- Display: Name, Email (read-only)
- Editable form:
  - Full Name (text input)
  - Phone (text input)
  - Occupation (text input)
- "SAVE CHANGES" button → updates `users` table
- "SIGN OUT" button (secondary, at bottom) → calls Supabase `signOut()`, redirects to `/`

### 4.13 Admin Dashboard (`/admin`) — Protected (Admin Only)

**Access Control:** Only users with `role: 'admin'` in the `users` table can access. Others get redirected to `/`.

**Layout:** Own sidebar layout (separate from main site):
- Sidebar (left, 260px):
  - Damu Agencies logo at top
  - Nav items: Dashboard, Products, Inquiries
  - Active item: Red background highlight
  - "Back to Site" link at bottom
- Content area (right): Renders the active section

**Dashboard (`/admin` — default):**
- Stats grid (4 cards):
  - Total Products (count from `products` table)
  - Visible Products (count where `is_visible = true`)
  - Total Inquiries (count from `interested_products` table)
  - New Inquiries (count where `status = 'new'`)
- **⭐ PREMIUM — Stats Card Icon Background:**
  - Each stat card includes a subtle icon faded behind the number (e.g., 📦 for Products)
  - Icon opacity: `10%` — creates visual hierarchy without distraction
- Recent Inquiries table (last 5):
  - Columns: Customer Name, Product, Status, Date
  - Status badges: New (yellow), Contacted (blue), Completed (green)

**Products Management (`/admin/products`):**
- Table listing all products:
  - Columns: Name, Category, Available, Visible, Actions
  - Actions per row:
    - Toggle visibility (eye icon — shows/hides from public catalog)
    - Edit (pencil icon — opens edit modal or page)
    - Delete (trash icon — with confirmation dialog)
- "Add New Product" button at top → opens form to create product

**Product Form (Add/Edit):**
- Fields: Name, Slug (auto-generated from name), Short Description, Full Description, Category (dropdown), Specifications (JSON editor or key-value pairs), Is Available (toggle), Is Visible (toggle)
- Upload: Product images, `.glb` 3D model file
- Save → upserts to `products` table

**Inquiries Management (`/admin/inquiries`):**
- Table of all inquiries:
  - Columns: Customer Name, Email, Product Name, Status, Date, Actions
  - Status dropdown per row: New → Contacted → Completed
  - Changing status updates `interested_products` table
- Filters: All, New, Contacted, Completed
- Sort: Newest first (default)

### 4.14 Footer (All Pages)

- Dark background (slightly lighter than pure black: `#050505`)
- Top border: thin `#1a1a1a` line
- 4-column layout (stacks on mobile):
  1. **Company**: Logo + short description (2 lines about Damu Agencies)
  2. **Quick Links**: Home, About, Products, Gallery
  3. **Products**: Moisture Meters, Testing Machines, Industrial Equipment (links to filtered products page)
  4. **Contact**: Address, Phone, Email
- Bottom bar: `"© 2025 Damu Agencies. All rights reserved."` + links to Privacy Policy / Terms of Service
- Footer should feel like a solid anchor — not too tall, not too cramped

**⭐ PREMIUM — Footer Gradient:**
```css
background: linear-gradient(180deg, #050505, #000000);
```
Creates depth between the page content and footer.

---

## 5. DATABASE SCHEMA (SUPABASE)

### Table: `users`
| Column | Type | Notes |
|---|---|---|
| `id` | UUID (PK) | Same as Supabase Auth user ID |
| `email` | TEXT | Unique, from auth |
| `full_name` | TEXT | From signup form |
| `phone` | TEXT | Nullable, set in profile |
| `occupation` | TEXT | Nullable, set in profile |
| `role` | TEXT | Default: `'user'`, can be `'admin'` |
| `created_at` | TIMESTAMPTZ | Default: `now()` |

### Table: `products`
| Column | Type | Notes |
|---|---|---|
| `id` | UUID (PK) | Auto-generated |
| `slug` | TEXT | Unique, URL-friendly (e.g., `moisture-meter-pro-x1`) |
| `name` | TEXT | Display name |
| `short_description` | TEXT | 1-2 sentence summary |
| `description` | TEXT | Full product description |
| `category_id` | TEXT | e.g., `moisture-meters`, `testing-machines`, `industrial-equipment` |
| `is_available` | BOOLEAN | Default: `true` |
| `is_visible` | BOOLEAN | Default: `true` (admin can hide products) |
| `specifications` | JSONB | Key-value pairs, e.g., `{ "Accuracy": "±0.1%", "Weight": "2.5kg" }` |
| `model_url` | TEXT | Path/URL to `.glb` 3D model file (nullable) |
| `image_url` | TEXT | Path/URL to product image (nullable) |
| `created_at` | TIMESTAMPTZ | Default: `now()` |

### Table: `interested_products` (Inquiries)
| Column | Type | Notes |
|---|---|---|
| `id` | UUID (PK) | Auto-generated |
| `user_id` | UUID (FK → users.id) | Who submitted the inquiry |
| `product_id` | UUID (FK → products.id) | Which product they're interested in |
| `status` | TEXT | `'new'` (default), `'contacted'`, `'completed'` |
| `created_at` | TIMESTAMPTZ | Default: `now()` |

---

## 6. 3D MODEL INTEGRATION

### Technology: `@google/model-viewer`

Install: `npm install @google/model-viewer`

Usage in React/Next.js:
```jsx
<model-viewer
  src="/models/product-name.glb"
  alt="Product 3D Model"
  camera-controls
  auto-rotate
  ar
  ar-modes="webxr scene-viewer quick-look"
  shadow-intensity="1"
  style={{ width: '100%', height: '400px', background: '#0a0a0a' }}
>
  <button slot="ar-button" style="...">View in AR</button>
</model-viewer>
```

### Where 3D Models Appear:
1. **Product Detail Page** (`/products/[slug]`) — Main 3D viewer, large, interactive
2. **Gallery Page** — Smaller auto-rotating thumbnails
3. **Product Cards** (optional) — Static poster image or mini auto-rotating viewer

### File Storage:
- `.glb` files stored in Supabase Storage bucket or `/public/models/` directory
- Referenced via `model_url` column in `products` table

### AR Support:
- `model-viewer` automatically enables AR on supported devices (Android Chrome, iOS Safari)
- Shows a "View in AR" button when AR is available
- Users can place the 3D model in their real-world environment via their camera

---

## 7. FOLDER STRUCTURE

```
src/
├── app/
│   ├── globals.css               ← Global styles, resets, grid background
│   ├── layout.js                 ← Root layout (wraps Header + Footer around all pages)
│   ├── layout.module.css
│   ├── page.js                   ← Home page
│   ├── page.module.css           ← Home page styles
│   ├── about/
│   │   ├── page.js
│   │   └── page.module.css
│   ├── products/
│   │   ├── page.js               ← Product listing with filters
│   │   ├── page.module.css
│   │   └── [slug]/
│   │       ├── page.js           ← Product detail (Server Component)
│   │       ├── page.module.css
│   │       └── ProductDetailClient.jsx  ← Client-side interactivity (3D viewer, inquiry button)
│   ├── gallery/
│   │   ├── page.js
│   │   └── page.module.css
│   ├── blogs/
│   │   ├── page.js
│   │   └── page.module.css
│   ├── contact/
│   │   ├── page.js
│   │   └── page.module.css
│   ├── login/
│   │   ├── page.js
│   │   └── page.module.css
│   ├── signup/
│   │   ├── page.js
│   │   └── page.module.css
│   ├── profile/
│   │   ├── page.js
│   │   └── page.module.css
│   ├── admin/
│   │   ├── layout.js             ← Admin sidebar layout
│   │   ├── layout.module.css
│   │   ├── page.js               ← Admin dashboard
│   │   ├── page.module.css
│   │   ├── products/
│   │   │   ├── page.js
│   │   │   └── page.module.css
│   │   └── inquiries/
│   │       ├── page.js
│   │       └── page.module.css
│   └── auth/
│       └── callback/
│           └── route.js          ← Supabase auth callback handler
├── components/
│   ├── layout/
│   │   ├── Header/
│   │   │   ├── Header.jsx
│   │   │   └── Header.module.css
│   │   └── Footer/
│   │       ├── Footer.jsx
│   │       └── Footer.module.css
│   └── ui/
│       ├── Button/
│       │   ├── Button.jsx
│       │   └── Button.module.css
│       ├── Card/
│       │   ├── Card.jsx
│       │   └── Card.module.css
│       ├── Badge/
│       │   ├── Badge.jsx
│       │   └── Badge.module.css
│       ├── ScrollReveal.jsx      ← Framer Motion scroll animation wrapper
│       └── ModelViewer/
│           ├── ModelViewer.jsx   ← 3D model viewer component wrapper
│           └── ModelViewer.module.css
├── lib/
│   └── supabase/
│       ├── client.js             ← Browser-side Supabase client (createBrowserClient)
│       └── server.js             ← Server-side Supabase client (createServerClient)
├── styles/
│   ├── variables.css             ← All CSS custom properties (colors, spacing, shadows, etc.)
│   └── globals.css               ← Global resets, base typography, grid background pattern
└── public/
    ├── logo.png                  ← Company logo
    └── models/                   ← .glb 3D model files
        ├── moisture-meter-pro-x1.glb
        └── ...
```

---

## 8. SUPABASE CLIENT SETUP

### Browser Client (`src/lib/supabase/client.js`):
```js
import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  )
}
```

### Server Client (`src/lib/supabase/server.js`):
```js
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

export async function createClient() {
  const cookieStore = await cookies()
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        getAll() { return cookieStore.getAll() },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options)
          )
        },
      },
    }
  )
}
```

### Environment Variables (`.env.local`):
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

---

## 9. KEY INTERACTIONS & USER FLOWS

### Flow 1: Customer Submits Inquiry
```
Customer visits /products → clicks product card → /products/[slug]
→ clicks "I'M INTERESTED"
  → IF logged in: save to interested_products table, show success toast
  → IF not logged in: redirect to /login?redirect=/products/[slug]
    → after login, redirect back → click again → saves inquiry
```

### Flow 2: New User Registration
```
/signup → fill form → Supabase creates auth user
→ "Check your email" message shown
→ User clicks email verification link
→ Supabase redirects to /auth/callback
→ Callback creates row in users table
→ Redirects to /login
→ User logs in → session created
```

### Flow 3: Admin Manages Inquiry
```
Admin logs in → /admin → sees new inquiry count
→ /admin/inquiries → sees table of all inquiries
→ Changes status: new → contacted (after calling customer)
→ Changes status: contacted → completed (after deal closed)
```

### Flow 4: Admin Manages Products
```
/admin/products → sees all products
→ "Add New Product" → fills form (name, description, specs, category, upload .glb)
→ Save → product appears in catalog
→ Toggle visibility → product hidden/shown from public
→ Edit → update any field
→ Delete → confirm → removed from catalog
```

---

## 10. RESPONSIVE BREAKPOINTS

| Breakpoint | Width | Layout Changes |
|---|---|---|
| Desktop | > 1024px | Full layouts, sidebars visible, 3-4 column grids |
| Tablet | 768px - 1024px | 2-column grids, sidebar collapses, reduced padding |
| Mobile | < 768px | Single column, hamburger menu, stacked layouts, full-width cards |

**Mobile-specific:**
- Header: Hamburger menu with full-screen overlay
- Products sidebar: Becomes horizontal scrollable filter bar
- Admin sidebar: Collapses to a top bar with dropdown
- Hero buttons: Stack vertically
- Stats: 2x2 grid → 1-column list
- Footer: Single column, items stacked

---

## 11. PERFORMANCE & BEST PRACTICES

1. **Images**: Use Next.js `<Image>` component for optimization (lazy loading, WebP conversion)
2. **3D Models**: Load `model-viewer` dynamically (lazy/conditional import) — don't load it on pages without 3D content
3. **Fonts**: Use `next/font/google` for Inter and JetBrains Mono to avoid layout shift
4. **SEO**: Each page needs: proper `<title>`, `<meta description>`, single `<h1>`, semantic HTML
5. **Accessibility**: All interactive elements need unique IDs, proper `aria-labels`, keyboard navigation support
6. **Code Splitting**: Next.js App Router handles this automatically — use Client Components only where needed

---

## 12. WHAT TO BUILD FIRST (PRIORITY ORDER)

1. **Project setup** — `npx create-next-app`, install dependencies, set up folder structure
2. **Design system** — `variables.css`, `globals.css`, base components (Button, Card, Badge)
3. **Layout** — Root layout, Header, Footer
4. **Home page** — All 6 sections with animations
5. **Products listing** — With filters and demo data
6. **Product detail** — With 3D viewer integration
7. **About, Gallery, Contact, Blog pages**
8. **Auth** — Login, Signup, Callback, Profile
9. **Admin dashboard** — Dashboard, Products CRUD, Inquiries management
10. **Polish** — Responsive testing, animation tuning, edge cases

---

> **Remember**: This is a real business website, not a demo. Every design choice should communicate **precision, reliability, and industrial authority**. The 3D models are the hero feature — make them shine. The red/black/white palette should feel bold and unapologetic. When in doubt, make it feel like a high-end engineering firm's website, not a generic template.

---

## FINAL DESIGN PRINCIPLES

The site should feel:

- **Industrial** — engineered, not designed
- **Precise** — every pixel is intentional
- **Minimal** — no clutter, no noise
- **Cinematic** — dramatic, atmospheric, immersive
