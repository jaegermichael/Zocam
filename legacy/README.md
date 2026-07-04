# ZOCam Security Solutions 🛡️

A modern, premium, corporate website for **ZOCam Security Solutions**, a Zimbabwe-based security and surveillance company offering CCTV installation, access control, alarm systems, electric fencing, biometrics, GPS vehicle tracking, network cabling, and 24/7 monitoring services.

## 🎯 Project Goal
Build a trustworthy, high-tech, single-page corporate website that communicates professionalism and advanced security expertise, converts visitors into leads via a quote request form, and works flawlessly across desktop, tablet, and mobile.

---

## 🎨 Design Features

- **Color palette:** Deep navy/black (`#050b18`–`#0e1c38`), electric blue (`#1e6fef`), cyan accent (`#00d9ff`), amber accent (`#ffb020`), white/off-white surfaces.
- **Typography:** Poppins (headings), Inter (body) via Google Fonts.
- **Icons:** Font Awesome 6.
- **Animations:** AOS (Animate On Scroll) library for fade/zoom reveals, animated hero background zoom, animated counters, pulsing WhatsApp button, hover lift/scale on cards and buttons.
- **Glassmorphism:** Frosted-glass navbar, hero tag pill, and industry cards using `backdrop-filter: blur()`.
- **Sticky navigation bar** with scroll-aware background and active-link highlighting.
- **Floating WhatsApp button** + **Back-to-top button**.
- **Dark/light contrast sections** alternating between navy (hero, trust bar, industries, process) and white/off-white (services, why-us, projects, testimonials, contact) for a premium editorial feel.
- Fully **responsive** (desktop / tablet / mobile) with a slide-down mobile menu.

---

## 🧩 Page Sections (single-page site: `index.html`)

1. **Hero** – Full-bleed background image, headline "Protecting What Matters Most", subheadline, dual CTAs (Get a Free Quote / Contact Us).
2. **Trust Indicators** – Animated counters: Years of Experience, Projects Completed, Happy Clients, 24/7 Support, Certified Technicians.
3. **Services** – 9 service cards with images, icons, descriptions and "Learn More" links: CCTV, Alarms, Access Control, Biometrics, Electric Fencing, GPS Tracking, Intercoms, Structured Cabling, Maintenance & Support.
4. **Why Choose ZOCam** – Image + 6 feature cards (Professional Installation, Quality Equipment, Affordable Solutions, Rapid Response, Custom Assessments, Nationwide Coverage).
5. **Industries We Serve** – 8-item icon grid (Residential, Offices, Schools, Retail, Warehouses, Factories, Farms, Government).
6. **Featured Projects** – 4 portfolio cards with images and descriptions.
7. **How It Works** – 6-step process (Consultation → Site Assessment → Proposal → Installation → Testing & Training → Ongoing Support).
8. **Testimonials** – JS-powered carousel with 4 client reviews, dots, arrows, autoplay, swipe support.
9. **Call To Action** – Full-width banner with Request Quote / Call Now buttons.
10. **Contact** – Phone, WhatsApp link, email, Harare location, and a working lead-capture form (Name, Phone, Email, Service Needed, Message).
11. **Footer** – Company overview, quick links, services list, contact info, social icons, copyright.

Plus: floating WhatsApp button and back-to-top button available site-wide.

---

## 🌐 Functional URIs / Anchors

Single page (`index.html`) with in-page anchors:

| Anchor | Section |
|---|---|
| `#home` | Hero |
| `#trust` | Trust indicators |
| `#services` | Services |
| `#why-us` | Why Choose ZOCam |
| `#industries` | Industries We Serve |
| `#projects` | Featured Projects |
| `#process` | How It Works |
| `#testimonials` | Testimonials |
| `#contact` | Contact form & info |
| `#contact-info` | Contact details block (used by hero "Contact Us" button) |

External links: `tel:+263771234567`, `https://wa.me/263771234567`, `mailto:info@zocamsecurity.co.zw` (placeholder contact details — update with real company details before launch).

---

## 🗄️ Data Model / Storage

Uses the built-in **RESTful Table API** for lead capture.

### Table: `contact_submissions`
| Field | Type | Description |
|---|---|---|
| `id` | text | Unique record ID (auto) |
| `name` | text | Full name of the enquirer |
| `phone` | text | Phone number |
| `email` | text | Email address |
| `service` | text | Service needed (dropdown selection) |
| `message` | rich_text | Message / property details |
| `status` | text (enum: new, contacted, closed) | Lead follow-up status |

The contact form (`#contact-form`) submits via `fetch()` `POST` to `tables/contact_submissions`. On success it shows a confirmation message; on failure it asks the user to call/WhatsApp directly.

---

## 📁 File Structure

```
/
├── index.html          # Full single-page site (all 11 sections)
├── css/
│   └── style.css       # All styling, responsive rules, animations
├── js/
│   └── script.js       # Nav, counters, carousel, form submission, scroll logic
└── README.md
```

---

## ✅ Currently Implemented
- All 11 requested sections, fully responsive
- Sticky glassmorphic navbar with mobile hamburger menu
- Animated hero with background image + grid overlay
- Animated trust-indicator counters (IntersectionObserver-triggered)
- 9 service cards, 6 "why us" cards, 8 industry cards, 4 project cards, 6 process steps
- Auto-playing testimonial carousel with manual controls + swipe support
- Working lead-capture contact form wired to the Table API
- Floating WhatsApp button + back-to-top button
- SEO meta tags (title, description, keywords)
- AOS scroll-reveal animations throughout

## 🚧 Not Yet Implemented
- Real company photography (current images are stock/reference images — recommend replacing with ZOCam's own project photography before launch)
- Live Google Maps embed (currently a styled image placeholder with a location tag)
- Multi-language support (e.g., Shona/Ndebele)
- Admin dashboard for viewing/managing form submissions (submissions are stored in the `contact_submissions` table and can be viewed via the Table API)
- Blog / news section
- Individual service detail pages (currently "Learn More" links scroll to the contact form)

## 🔭 Recommended Next Steps
1. Replace placeholder phone/email/WhatsApp numbers with ZOCam's real contact details.
2. Swap in ZOCam's own project photography for hero, services, projects, and CTA sections.
3. Embed a real Google Maps iframe for the Harare office location.
4. Add a simple internal page (or table-driven view) so staff can review new leads from `contact_submissions`.
5. Consider adding dedicated service detail pages/modals for deeper SEO content per service.

---

## 🚀 Deployment
To publish this website, go to the **Publish tab** in your development environment and click publish. Your site will go live and you'll receive a shareable URL.
