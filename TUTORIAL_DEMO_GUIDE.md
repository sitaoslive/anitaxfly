# RIDE OR FLY — COMPLETE FEATURE TUTORIAL & LIVE DEMO PLAYBOOK FOR ANITA

> **Live Website:** `https://anitaxfly-phi.vercel.app`  
> **Interactive On-Site Tutorial:** `https://anitaxfly-phi.vercel.app/tutorial`  
> **Super Admin HQ:** `https://anitaxfly-phi.vercel.app/admin/super`  
> **Role Login Switcher:** `https://anitaxfly-phi.vercel.app/admin/login`

This tutorial explains **every single feature** of the Ride or Fly website in plain, easy-to-follow language, and gives you a **step-by-step live demo script** to show Anita how every dashboard works (Customer, Pilot, Motorcycle Instructor, Brand, Independent Provider, and Anita's Super Admin).

---

## 1. HOW TO NAVIGATE EVERYTHING DURING THE DEMO (3 EASY WAYS)

You never have to type URLs manually while presenting:

1. **The Floating "Demo Hub · Todos los Roles" Button (Bottom-Right Corner of EVERY Page):**
   - Click it from **any page** (even the `/` homepage).
   - Use the 4 filter tabs (**Todos**, **Anita Admin**, **Piloto/Marca**, **Cliente**) or the built-in search bar to jump to any of the **59 screens** in 1 click.
2. **The Top Quick-Portal Strip Inside Super Admin (`/admin/super`):**
   - While showing Anita her Super Admin, the top bar has 1-click pills for **Pilot OS**, **Instructor OS**, **Brand OS**, **Provider OS**, **Partner Join**, **Founder Studio**, **Legal Center**, **Form Builder**, **Readiness**, and **Customer Passport**.
   - Plus, the **AI Command Bar** in the Super Admin header lets you type `"piloto"`, `"brand"`, `"precios"`, or `"legal"` and jump straight there.
3. **The Interactive Presenter Playbook (`/tutorial`):**
   - Open `/tutorial` in one browser tab and click **"New Tab"** on each of the 10 steps while ticking off checkboxes live as you present.

---

## 2. COMPLETE MAP OF FEATURES (EXPLAINED SIMPLY)

### A. Public Website & Customer Experience

| Feature | URL | What It Does & Why It Matters |
|---|---|---|
| **Dual Cinematic Gateway** | `/` | Split-screen entrance: **RIDE (Cero a Cien Motorcycles)** on the left, **FLY (Skyfly Paragliding)** on the right. Supports ES/EN toggle, hover animations, and discreet ecosystem menu. |
| **Ecosystem Home** | `/ecosistema` | Full story of the Ride or Fly universe uniting both brands, featured experiences, and trust signals. |
| **Cero a Cien Academy (RIDE)** | `/cero-a-cien` | Motorcycle courses from zero experience to advanced off-road, with clear levels and course cards. |
| **Skyfly Marketplace (FLY)** | `/skyfly` | Tandem paragliding experiences and dedicated flying site pages (e.g., `/skyfly/voladeros/san-felix`). |
| **Unified Marketplace** | `/explore` | One searchable catalog combining motorcycle classes, flights, tours, and gear. |
| **Multi-Day Tours** | `/tours` | Guided motorcycle expeditions with stage-by-stage itineraries, terrain types, and group capacity. |
| **Official Boutique / Shop** | `/shop` | Apparel, helmets, jerseys, and partner brand merchandise. |
| **Ride or Fly Club** | `/club` | Customer membership tiers with an **interactive savings calculator** showing automatic 15% discounts. |
| **Unified Checkout** | `/checkout` | Clean checkout supporting Wompi Colombia (cards, PSE, Nequi) and Whop memberships with atomic slot locks (no double bookings). |
| **Adventure Passport** | `/passport` | The customer's personal app: upcoming bookings, offline QR boarding pass, 4K flight photo/video vault, adventure points, and badges. |
| **Health & Safety Pass** | `/health-pass` | Private medical & EPS intake form protected under Colombia's Ley 1581 — isolated from marketing tools. |
| **Adventure DNA Quiz** | `/adventure-dna` | Interactive quiz recommending the best motorcycle course or flight based on personality and experience. |
| **Last-Minute Drops & Deals** | `/last-minute`, `/deals` | Fill empty flight seats or course spots automatically with timed promotions. |
| **Public Legal Center** | `/legal` | Transparent privacy policies, waivers, and terms of service with version checksums. |

---

### B. Operational Dashboards (Show These to Anita!)

#### 1. Pilot Cockpit — `/pilot` (Skyfly Paragliding)
- **Who uses it:** Tandem paragliding pilots at the launchpad.
- **Key features to show:**
  - **Turn Queue & Assigned Flights:** Pilots only see their own assigned passengers (strict tenant isolation).
  - **Live Wind Telemetry & Human Flight Authorization:** Weather data is advisory ONLY — the pilot explicitly toggles flight authorization. The software **never** authorizes takeoffs automatically.
  - **QR Code Check-In:** Click **"Simular Escaneo QR"** to verify the passenger at launch.
  - **4-Point Pre-Flight Safety Checklist:** Harness, reserve pin, radio frequency, and passenger briefing must all be checked before flight timer starts.
  - **Live Flight Timer & 4K Media Delivery:** Tracks flight duration and pushes photos/videos directly to the customer's Adventure Passport.

#### 2. Instructor OS — `/instructor` (Cero a Cien Motorcycle Academy)
- **Who uses it:** Motorcycle riding instructors.
- **Key features to show:**
  - Student roster & attendance check-in.
  - Motorcycle & safety gear assignment (verifying bike maintenance and helmet readiness).
  - **Interactive Skill Rubric:** Score students on clutch control, emergency braking, and cornering.
  - Digital badge / progression unlock to the student's Adventure Passport.

#### 3. Brand OS — `/brand/dashboard` (Motorcycle Brands, Gear Stores & Sponsors)
- **Who uses it:** Manufacturers (e.g., Royal Enfield, KTM), gear shops, and sponsors.
- **Key features to show:**
  - **Demo Brand Switcher** at top right (switch between brands live).
  - **Executive Overview & Brand AI Assistant:** Sales metrics, qualified leads, test rides completed, and AI campaign suggestions.
  - **Tienda Oficial & Stock:** Manage merchandise catalog and automatic commissions.
  - **Campaign Studio:** Schedule banners across RIDE and FLY universes.
  - **Deal Room de Patrocinios:** Sponsorship placements and budgets.
  - **Prospectos & Test Rides:** Track dealership leads and test ride bookings (`/test-rides`).

#### 4. Provider OS — `/provider/dashboard` (Third-Party Pilots, Academies & Tour Operators)
- **Who uses it:** Independent professionals and external companies selling on Ride or Fly.
- **Key features to show:**
  - Multi-tenant organization switcher at top right.
  - **Bookings, Availability & Net Payouts:** Transparent breakdown of GMV, platform commission, gateway fee, and net earnings.
  - **Membresía & Ahorro Calculator:** Interactive sliders proving why upgrading from **Partner (Free, 18%/8%)** to **Pro (10%/4%)** or **Business (6%/2%)** saves providers money as they grow.

#### 5. Universal Partner Self-Onboarding — `/partners/join`
- **Who uses it:** Any pilot, instructor, tour guide, brand, sponsor, or club wanting to join Ride or Fly.
- **Key features to show:**
  - Adaptive onboarding: choosing **"Soy piloto"** asks for flight qualifications & flying sites; choosing **"Tengo una marca"** asks for store & catalog info. Zero manual setup work for Anita until final approval!

---

### C. Anita's Command Center & Super Admin Tools

#### 1. Super Admin HQ — `/admin/super`
The single control tower for Anita, featuring:
- **AI Command Bar:** Search any action or jump to any dashboard instantly.
- **Business Studio ("Tu negocio. Tus reglas."):** 12 clean, no-code cards covering company legal info, brands, RIDE Studio, FLY Studio, team, legal & safety, resources, memberships, partnerships, revenue, forms, and website CMS — plus the **Centro de Aprobaciones** drawer where Anita approves or reviews pending items in 1 click.
- **Catálogo & Imágenes (Editable):** Live 2-column catalog editor connected permanently to `/api/catalog` (server-persisted across refreshes/devices) with historical price protection so existing customer bookings never change price retroactively.
- **Executive Dashboard:** Revenue overview, recurring subscriptions, commissions, active partners, and Club members.
- **Control Maestro (32/32) & Flujo Ecosistema:** 32-point launch readiness checklist and interactive 8-level ecosystem topology diagram.
- **Business Inbox:** Exception-only inbox for expiring documents, unassigned bookings, and pending partner approvals.
- **Ciudades & Voladeros:** Toggle flying site operational status (Active vs Weather Paused).
- **Interactive Feature Flags:** Turn platform modules on or off at runtime without redeploying code.

#### 2. Specialized Admin Studios (Accessible from Sidebar or Demo Hub)
- **Business Studio Standalone (`/admin/studio`):** Focused clean view of Anita's 12 business modules.
- **Founder Launch Studio (`/onboarding/founder`):** 6-step guided onboarding where Anita fills in real company details, delegates tasks to her team, imports her catalog, and tracks Go-Live completeness.
- **Revenue Studio & Alpha Vision OS (`/admin/revenue`):** Dual-rate commissions, multi-component booking splits, immutable SHA-256 financial ledger, and the two-phase **COP 60,000,000 investment recovery** model.
- **Partner Activation Center (`/admin/partners`) & Onboarding Templates (`/admin/onboarding-templates`):** Manage incoming partner applications and customize onboarding forms per role.
- **Legal & Safety Center (`/admin/legal`):** Manage versioned liability waivers with cryptographic checksums and scope rules.
- **Dynamic Form Builder (`/admin/forms`):** Add custom booking/health fields (allergies, weight, EPS, riding level) without developers.
- **Client Readiness Dashboard (`/admin/readiness`):** Real-time status of all external integrations (Supabase, Wompi, Whop, Meta WhatsApp, n8n, GHL, Google Calendar).
- **Operations & Growth Tools:** `/admin/calendario`, `/admin/voladeros`, `/admin/pilotos`, `/admin/precios`, `/admin/rescates`, `/admin/simulador`, `/admin/automatizaciones`, `/admin/inteligencia`, `/admin/gateway`.

---

## 3. RECOMMENDED 15-MINUTE DEMO FLOW FOR ANITA

1. **Start at `/` (2 min):** Show the luxury split-screen RIDE vs FLY gateway and ES/EN toggle.
2. **Jump to `/explore` & `/club` (2 min):** Show how customers discover adventures and calculate 15% Club savings.
3. **Jump to `/passport` & `/health-pass` (2 min):** Show the customer's QR ticket, 4K flight photo vault, and private medical waiver.
4. **Jump to `/pilot` (2 min):** Show the Pilot Cockpit — wind safety toggle, QR scan, 4-point checklist, and flight timer.
5. **Jump to `/instructor` (1 min):** Show the Motorcycle Instructor rubric and bike check.
6. **Jump to `/brand/dashboard` (2 min):** Show how brands like Royal Enfield manage products, test rides, and sponsorships.
7. **Jump to `/provider/dashboard` & `/partners/join` (2 min):** Show how independent pilots/guides onboard themselves and calculate commission savings.
8. **Finish strong at `/admin/super` & `/admin/revenue` (4 min):**
   - Show **"Tu negocio. Tus reglas."** (Business Studio) and approve an item in **Centro de Aprobaciones**.
   - Edit a price live in **Catálogo & Imágenes (Editable)** and click save.
   - Show **Revenue Studio (`/admin/revenue`)** and **Founder Launch Studio (`/onboarding/founder`)** so she sees how easy it is to go live with her real business details!
