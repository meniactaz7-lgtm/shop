# Alpha Store

A landing page for **Alpha Store** — a simple online-store platform for small businesses in Chingola, Zambia, with Mobile Money (MTN & Airtel) built into checkout.

Built to support the beta-launch stage: a page you can send to shop owners to explain the idea and collect the first 10 founding businesses.

## Preview

Open `index.html` in any browser — no build step required.

## Structure

```
alpha-store/
├── index.html          # All page content and sections
├── css/
│   └── style.css       # Design tokens + all styling
├── js/
│   └── main.js         # Ticket animation, stat counters, nav, form handling
└── README.md
```

## Sections

- **Hero** — headline, CTA, and a live-order "ticket" animation
- **Before / After** — the problem this solves, in the shop owner's own terms
- **How it works** — the 4-step process from signup to getting paid
- **Features** — what founding businesses get
- **Why Chingola** — framing for starting local, plus a placeholder for a real quote once you have one
- **Beta offer** — the founding-partner pitch (first 10 shops, free for 3 months)
- **Contact form** — collects name, business name, WhatsApp number, and business type

## Things to customize before you launch

1. **Contact form backend** — `js/main.js` currently just shows a confirmation message. Wire the `initContactForm()` function up to a real endpoint (your own backend, or a service like [Formspree](https://formspree.io) or [Getform](https://getform.io)) so submissions actually reach you.
2. **Pricing** — the beta card says "a simple monthly fee" after the free period. Fill in a real number once you've decided.
3. **Quote placeholder** — in the "Why Chingola" section, swap the bracketed placeholder text for a real quote from your first shop owner once you have one.
4. **Sample orders** — `SAMPLE_ORDERS` in `main.js` are illustrative. Update or remove once you have real (or realistic) product/shop names.
5. **Favicon & social preview image** — none included yet; add a `favicon.ico` and Open Graph meta tags before sharing the link widely.

## Deploying

This is a static site — you can host it for free on:
- **GitHub Pages** — push this folder to a repo, enable Pages in Settings, done.
- **Netlify / Vercel** — drag-and-drop the folder or connect the repo.

## Tech

Plain HTML, CSS, and vanilla JavaScript — no framework, no build tools, no dependencies beyond Google Fonts (Fraunces, Space Grotesk, IBM Plex Mono).
