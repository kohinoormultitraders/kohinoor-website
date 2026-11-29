# Kohinoor Charcoal — website + CMS (Next.js)

Public website built from your four designs (Home, About, Products, Where to buy),
with a content manager at **/admin** where every text, image, link and contact detail can be edited.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000   (admin: http://localhost:3000/admin)
```

Production:

```bash
npm run build
npm start
```

Requires Node.js 18.18+ (Node 20/22 recommended). Fonts (Bebas Neue, DM Sans, Kaushan Script)
are downloaded from Google Fonts by Next during `npm run build` / `dev`, so the first build needs internet.

## Admin login

Set in `.env.local`:

```
ADMIN_PASSWORD=your-password
ADMIN_SECRET=long-random-string
```

Change both before going live, then restart the server.

## What you can edit in /admin

| Section | Controls |
|---|---|
| Header, footer & contact details | logo, menu links, header button, phone numbers, email, address, footer text/links/tagline, copyright, credit, Facebook/Instagram links |
| Home page | banner (tag, 2-line heading, text, both buttons, image), About teaser |
| About page | heading, intro text (use **bold**), image, Vision/Mission/Values cards (add/remove/reorder), founder block, community text, heading + Google Maps embed |
| Products | page heading, Retail and Bulk rows (label, title, text, image) — also feeds the Home page section |
| Where to buy | heading, Retail and Bulk cards (tags, titles, text, buttons, images) — also feeds the Home page section |
| Shared sections | gold strip items, customer logos (add/remove/reorder), "Perfect for multiple uses" photos, Request-a-quote form (labels, fields, required, button, thank-you message) |
| Images | upload / delete images (PNG, JPG, WebP, GIF up to 8 MB) |
| Quote requests | inbox for messages sent through the quote form; mark read / delete |

Each section has "Reset to the original design" to undo all edits.
Every page's browser-tab title and search description are editable too.

## Where data lives

Everything the CMS saves goes in the `data/` folder:

- `data/content.json` — edited content (anything missing falls back to the original design)
- `data/uploads/` — uploaded images
- `data/submissions.json` — quote requests

**Back this folder up.** It needs a host with a writable disk (a VPS, or a Node host with a persistent volume).
Serverless hosts such as Vercel have no persistent disk, so use a VPS/Docker host (or ask for the CMS to be moved to a database).

## Project layout

```
app/(site)/…        public pages        components/Sections.tsx   page sections
app/admin/…         admin screens       components/admin/…        admin UI
app/api/…           backend routes      lib/schema.ts             list of editable fields
lib/defaultContent.ts  original design text/images
```

To make a new thing editable: add it to `lib/types.ts`, `lib/defaultContent.ts` and `lib/schema.ts`, then use it in a component.
