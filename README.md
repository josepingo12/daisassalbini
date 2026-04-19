# Sassalbini · Landing Page

Landing page editoriale per **Sassalbini**, formaggi e salumi al banco dal 1968.
Castelnuovo Magra · Lunigiana.

> ⚠️ **Tutti i contenuti testuali, contatti, prezzi e indirizzi mercati sono
> placeholder realistici.** Cerca il marker `[DA SOSTITUIRE]` in `lib/sassalbini-data.ts`
> e nei file `.env*` per i dati da rimpiazzare.

---

## Stack

- **Next.js 16** · App Router, TypeScript, Turbopack
- **Tailwind CSS v4** con `@theme inline` e variabili CSS brand
- **shadcn/ui** (style: `base-nova`) + **shadcn-studio** blocks
- **Lucide** per le icone
- Font: **Fraunces** (display) + **Geist** (body) via `next/font/google`

## Avvio

```bash
npm run dev
```

Apri [http://localhost:3000](http://localhost:3000).

---

## Struttura sezioni (in `app/page.tsx`)

| Ordine | Sezione                | Sorgente                                                                       |
| ------ | ---------------------- | ------------------------------------------------------------------------------ |
| 1      | Navbar (sticky glass)  | `components/shadcn-studio/blocks/navbar-component-01/` · customizzato          |
| 2      | Hero (bento + parallax)| `components/shadcn-studio/blocks/hero-section-01/` · customizzato              |
| 3      | Storia 1968→2026 bento | `components/sections/storia.tsx` · **hand-crafted**                            |
| 4      | Prodotti bento + marquee | `components/shadcn-studio/blocks/product-list-01/` · customizzato            |
| 5      | Mercati (today live)   | `components/sections/mercati.tsx` · **hand-crafted**                           |
| 6      | Mappa interattiva      | `components/sections/mappa.tsx` + `mappa-map.tsx` · **Leaflet + OSM**          |
| 7      | Recensioni             | `components/shadcn-studio/blocks/testimonials-component-01/` · customizzato    |
| 8      | Footer                 | `components/sections/site-footer.tsx` · **hand-crafted**                       |

## Design system

Definito in `app/globals.css`:

| Token              | Hex       | Uso                          |
| ------------------ | --------- | ---------------------------- |
| `--bordeaux`       | `#5C0E1B` | Primary, CTA, accenti         |
| `--bordeaux-deep`  | `#3D0810` | Sezioni scure (Mercati)      |
| `--crema`          | `#F5EFE0` | Background principale         |
| `--crema-pale`     | `#FBF8EF` | Card, glass surfaces          |
| `--gold`           | `#C8A55A` | Highlight Mercati / Footer    |
| `--ink`            | `#1A1410` | Testo                         |
| `--stone`          | `#6B5D4F` | Testo muted                   |

Tutti questi sono mappati anche come token semantici shadcn (`--primary`, `--background`, ecc.).

### Utility custom

- `.font-display` — applica Fraunces con stylistic sets attivi
- `.glass` / `.glass-dark` / `.glass-bordeaux` — liquid glass surfaces
- `.paper` — gradient di sfondo crema con bagliori
- `.grain` — overlay di rumore SVG (carta)
- `.tracking-editorial` / `.tracking-eyebrow` — letter-spacing brand
- `.rise-in` + `.delay-1..5` — animazione di entrata staggered
- `.nav-link` — sottolineatura animata da destra → sinistra
- `.editorial-rule` — linee orizzontali sottili stile rivista

---

## Contenuti centralizzati

Tutti i dati delle sezioni sono in `lib/sassalbini-data.ts`:

- `brand` — nome, città, contatti, P.IVA, social
- `navigationItems` — voci del menu
- `storyEvents` — timeline 1968 → 2026 (6 milestone)
- `products` — 6 prodotti placeholder (formaggi/salumi)
- `markets` — 7 giorni (6 mercati + domenica riposo)
- `testimonials` — 6 recensioni clienti

**Per sostituire i dati reali**, modifica solo questo file.

---

## Da fare in sessioni successive

1. **Firebase backend**
   - Creare progetto Firebase
   - `npm i firebase`
   - Creare `lib/firebase.ts` con la config (chiavi in `.env.local`)
   - Hooks `useAuth`, `useProducts`, `useMarkets`
   - Migrare i dati statici da `sassalbini-data.ts` su Firestore
   - Storage per le immagini prodotti reali

2. **Area Admin**
   - Route protetta `/admin`
   - CRUD prodotti, mercati, recensioni
   - Form business account → collezione `business_requests`

3. **Premium shadcn-studio blocks** (opzionale)
   - I blocchi `timeline-component-02`, `product-list-02`, `cta-section-12`
     ecc. richiedono account shadcn-studio attivo
   - Compila `.env.local` con `EMAIL` e `LICENSE_KEY` (vedi `.env.local.example`)
   - Il registry `@ss-blocks` in `components.json` è già predisposto per
     leggerli come `${EMAIL}` e `${LICENSE_KEY}`
   - Esegui poi: `npx shadcn@latest add @ss-blocks/<nome-blocco>`

4. **Dati reali** (cerca il marker `[DA SOSTITUIRE]`)
   - Telefono, email, P.IVA → `lib/sassalbini-data.ts` → `brand`
   - Indirizzi mercati esatti → `markets`
   - Foto reali dei prodotti (sostituire URL Unsplash)
   - Recensioni vere dai clienti

---

## Comandi

```bash
npm run dev      # dev server (turbopack)
npm run build    # production build
npm run start    # serve production build
npm run lint     # eslint
```
