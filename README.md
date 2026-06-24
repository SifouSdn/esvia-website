# EsVia Suit Apart — Website

A fast, modern, **bilingual (Turkish + English)** marketing website for EsVia Suit Apart,
premium student housing in Eskişehir. Built with [Astro](https://astro.build) + Tailwind CSS.

- 🇹🇷 **Turkish is the default** language visitors see (`/`).
- 🇬🇧 **English** is one click away via the **TR / EN** toggle in the header (`/en`).
- Single long-scroll landing page: Hero → About → Rooms → Amenities → Location → FAQ → Contact.
- Mobile-first, animated, SEO-ready (meta tags, hreflang, JSON-LD local business), WhatsApp integration.

---

## 1. Run it on your computer

You need [Node.js](https://nodejs.org) (v18+; v24 is installed here).

```bash
npm install      # first time only — downloads dependencies
npm run dev      # start a live preview at http://localhost:4321
```

Open **http://localhost:4321** for Turkish, **http://localhost:4321/en** for English.
The page reloads automatically as you edit files.

```bash
npm run build    # create the final website in the dist/ folder
npm run preview  # preview that final build locally
```

---

## 2. Edit the text (both languages in one place)

**All website text lives in one file:** [`src/i18n/ui.ts`](src/i18n/ui.ts)

It has two blocks: `tr` (Turkish) and `en` (English). Each line is a key + the text:

```ts
'hero.title': 'Otel kadar lüks,\nev kadar sıcak.',   // <- Turkish
...
'hero.title': 'As luxurious as a hotel,\nas warm as home.',  // <- English
```

Change the text on the right of the `:` — **keep the key on the left the same** in both
blocks. `\n` means "line break". That's it; the whole site updates.

> Phone number, WhatsApp and address also appear in `ui.ts`. The WhatsApp/`tel:` number
> in international format (`905373475484`) is set in `src/components/Contact.astro` and
> `src/components/Footer.astro` if you ever need to change it.

---

## 3. Add real photos

Right now the Hero image and the 3 room cards use elegant placeholders.
To use real photos:

1. Put your images in the **`public/`** folder, e.g. `public/room-1.jpg`.
2. In [`src/components/Hero.astro`](src/components/Hero.astro) replace the placeholder
   `<div>` (look for the comment *"Replace with a real room photo"*) with:
   ```html
   <img src="/room-1.jpg" alt="EsVia oda" class="h-full w-full object-cover" />
   ```
3. Do the same for the cards in [`src/components/Rooms.astro`](src/components/Rooms.astro).

Recommended: wide, bright photos around 1600px. Use `.jpg` for photos, `.webp` for best speed.

---

## 4. Change colors / fonts

- **Colors** (brand teal + gold): [`tailwind.config.mjs`](tailwind.config.mjs) → `colors`.
- **Fonts**: `Fraunces` (headings) + `Plus Jakarta Sans` (body), loaded in
  [`src/layouts/Layout.astro`](src/layouts/Layout.astro).

---

## 5. Put it online (free options)

The build produces a plain static website (`dist/`) that any host can serve.

**Easiest — Netlify or Vercel (free):**
1. Push this folder to a GitHub repo.
2. Sign in to [netlify.com](https://netlify.com) or [vercel.com] → "Import project".
3. They auto-detect Astro. Build command `npm run build`, publish directory `dist`. Done.
4. Connect the `esvia.com.tr` domain in the host's domain settings.

**Traditional shared hosting / cPanel:**
Run `npm run build` and upload the **contents of the `dist/` folder** to your `public_html`.

---

## Project structure

```
src/
  i18n/ui.ts          ← ALL text (TR + EN) — edit here
  i18n/utils.ts       ← language helpers (rarely touched)
  layouts/Layout.astro← <head>, SEO, fonts, scroll animations
  components/         ← each section of the page
    Header, Hero, TrustBar, About, Rooms, Amenities,
    Location, FAQ, Contact, Footer, LangToggle, Landing
  pages/
    index.astro       ← Turkish homepage  (/)
    en/index.astro    ← English homepage  (/en)
  styles/global.css   ← base styles, buttons, animations
public/favicon.svg    ← site icon
```
