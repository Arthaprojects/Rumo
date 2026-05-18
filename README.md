# Bharti × Rumo — Website

A four-page static frontend for Bharti Ramchandani's personal brand and the Rumo platform for expats in Portugal.

## Files

```
index.html      ← Bharti's personal homepage (the Joana-Galvao-style hero)
about.html      ← Bharti's story
rumo.html       ← The Rumo services page (8 launch services with prices)
contact.html    ← Contact form (name, email, phone, topic, message)
assets/
  style.css     ← Full design system (Mediterranean editorial aesthetic)
  script.js     ← Nav toggle, scroll reveal, form, light parallax
```

## How to view

Just open `index.html` in any browser. No build step. No dependencies beyond Google Fonts (Fraunces + Manrope), loaded over CDN.

For a real deploy, drop the folder on Netlify / Vercel / Cloudflare Pages as-is.

## Design direction

- **Aesthetic:** warm editorial / Portuguese paper-and-azulejo. Cream paper background, Porto-azulejo deep teal, terracotta-rooftop accents, gold detail.
- **Fonts:** Fraunces (display, with italic) + Manrope (body).
- **Motion:** staggered fade-up on hero load, scroll-triggered card reveals, marquee testimonials, gentle parallax on the portrait, slow-rotating Rumo compass mark. All respect `prefers-reduced-motion`.

## The 8 services on Rumo

1. **NIF Registration** — €99
2. **NISS Registration** — €119
3. **Bank Account Setup** — €269 *(featured)*
4. **Visa Guidance (D7, D8, D2, student, job-seeker, family)** — €249
5. **Lease Review** — €129
6. **Certified Translation** — from €49/doc
7. **Annual Tax Filing (IRS)** — €219/year
8. **Rumo Community Membership** — €19/month *(recurring)*

The five explicitly-priced services from the Rumo document are preserved verbatim (NIF, bank, lease, tax, community). The other three (NISS, visa, translation) were drawn from services explicitly named in the document text — their prices are sensible placeholders you can adjust.

## What to swap in

- **Bharti's portrait:** the SVG illustration on the homepage is a placeholder. Replace the `<svg>` block inside `.portrait__frame` (in `index.html`) with `<img src="path/to/bharti.jpg" alt="Bharti Ramchandani">`.
- **Contact form:** currently mocks submission. Point it at Formspree, Netlify Forms, or your own endpoint by replacing the `submit` handler in `script.js`.
- **YouTube subscriber count:** the "10K+" stat is approximate — update once you have an exact number.
- **Testimonials:** the four quotes are illustrative. Swap for real ones.
- **Pricing:** all editable in `rumo.html` — search for `service-card__price`.

## Notes

- Fully responsive (4 → 2 → 1 column breakpoints).
- Accessible: semantic HTML, focus states, prefers-reduced-motion handling, labeled form fields.
- No frameworks, no build step, no JS dependencies. Total weight under 60KB excluding fonts.
