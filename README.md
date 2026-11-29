# Kohinoor Charcoal — website + CMS (Next.js)

Public website built from your four designs (Home, About, Products, Where to buy),
with a content manager at **/admin** where every text, image, link and contact detail can be edited.

## Setup

You need two free accounts:

1. **MongoDB Atlas** (database) — create a free cluster, add a database user, and under *Network Access* allow
   `0.0.0.0/0` (required for Vercel). Copy the connection string from *Connect → Drivers*.
2. **Cloudinary** (images) — copy the Cloud name, API key and API secret from the dashboard.

Copy `.env.example` to `.env.local` and fill it in:

```
ADMIN_PASSWORD=...        # admin login password
ADMIN_SECRET=...          # long random string (signs the login cookie)
MONGODB_URI=mongodb+srv://USER:PASSWORD@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
MONGODB_DB=kohinoor
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
```

## Run it

```bash
npm install
npm run dev          # http://localhost:3000   (admin: http://localhost:3000/admin)
```

Requires Node.js 18.18+. Fonts (Bebas Neue, DM Sans, Kaushan Script) are fetched from Google Fonts by Next at build/dev time.

## Deploy on Vercel

Push the project to GitHub, import it in Vercel, and add the same environment variables
(Project → Settings → Environment Variables). Nothing is written to the server disk, so it works on Vercel.
The MongoDB collections (`content`, `submissions`) are created automatically on first save.

## What you can edit in /admin

| Section | Controls |
|---|---|
| Header, footer & contact details | logo, menu links, header button, phone numbers, email, address, footer text/links/tagline, copyright, credit, Facebook/Instagram links |
| Home page | banner (tag, 2-line heading, text, both buttons, image), About teaser |
| About page | heading, intro text (use **bold**), image, Vision/Mission/Values cards (add/remove/reorder), founder block, community text, heading + Google Maps embed |
| Products | page heading, Retail and Bulk rows (label, title, text, image) — also feeds the Home page section |
| Where to buy | heading, Retail and Bulk cards (tags, titles, text, buttons, images) — also feeds the Home page section |
| Shared sections | gold strip items, customer logos (add/remove/reorder), "Perfect for multiple uses" photos, Request-a-quote form (labels, fields, required, button, thank-you message) |
| Images | upload / delete images on Cloudinary (PNG, JPG, WebP, GIF up to 8 MB) |
| Quote requests | inbox for messages sent through the quote form; mark read / delete |

Each section has "Reset to the original design" to undo all edits.
Every page's browser-tab title and search description are editable too.

## Where data lives

- **MongoDB** — collection `content` (one document per section you edit; anything not edited falls back to the
  original design text), and collection `submissions` (quote requests).
- **Cloudinary** — uploaded images, in the `kohinoor/` folder. Images are uploaded directly from the browser to
  Cloudinary (so Vercel's request size limit doesn't apply) and delivered with automatic format/quality.
- If the database is temporarily unreachable, the public website keeps showing the original design content.

## Project layout

```
app/(site)/…        public pages        components/Sections.tsx   page sections
app/admin/…         admin screens       components/admin/…        admin UI
app/api/…           backend routes      lib/schema.ts             list of editable fields
lib/defaultContent.ts  original design text/images   lib/db.ts, lib/cloudinary.ts  storage
```

To make a new thing editable: add it to `lib/types.ts`, `lib/defaultContent.ts` and `lib/schema.ts`, then use it in a component.
