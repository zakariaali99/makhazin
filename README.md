# مخازن الدولية — Makhazin Alduwalia

One-page bilingual (Arabic/RTL ↔ English/LTR) site for Makhazin Alduwalia, a
Libyan foodstuffs importer.

Every colour, font, and piece of copy comes from the company's own brand deck
(`مخازن.pdf`) rather than being invented — see [Brand](#brand) below.

---

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
```

```bash
npm run build      # → dist/
npm run preview    # serve the production build locally
```

## Deploy

**Vercel** is the recommendation: zero-config for Vite, free TLS, global CDN,
and a preview URL per push. Netlify or Cloudflare Pages work identically.

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Output directory | `dist` |
| Node version | 20+ |

The site is fully static — no server, database, or environment variables.

## Folder structure

```
index.html            Meta tags, Open Graph, JSON-LD Organization schema
public/
  makhazin-mark.svg   The logo, vector-extracted from the brand PDF
  robots.txt
  sitemap.xml
src/
  main.jsx
  App.jsx             Composes the sections, starts the motion hooks
  content.js          ALL copy, Arabic + English. Edit text here, not in JSX.
  lang.jsx            Language/direction state, mirrored onto <html>
  scrollTo.js         Anchor scrolling that routes through Lenis
  index.css           Design tokens (@theme), base styles, reduced-motion rules
  hooks/
    useMotion.js      Smooth scroll, scroll reveals, parallax, magnetic CTAs
  components/
    ArchMark.jsx      The gate logo as an inline, animatable SVG path
    Preloader.jsx     Intro: outline draws → fills → wipes up (once per session)
    Nav.jsx  Hero.jsx  About.jsx  WhyUs.jsx
    Products.jsx  Identity.jsx  Contact.jsx  Footer.jsx
    Kicker.jsx        Shared section eyebrow label
scripts/
  shots.mjs           Dev-only visual QA: screenshots every section, both widths
reffrence/            Reference material — NOT part of the build
```

### Editing copy

All text lives in `src/content.js` as two objects, `AR` and `EN`. They are
mirror images of each other — if you add a key to one, add it to the other.

## Brand

Sampled directly from `مخازن.pdf`:

| Token | Value | Use |
| --- | --- | --- |
| `--color-teal-500` | `#0F6679` | Primary. The deck's dominant field colour. |
| `--color-amber-500` | `#F59D05` | Accent. The logo mark. |
| `--color-sand-100` | `#F7F4EE` | Light sections. |

Fonts are **El Messiri** (display) and **Tajawal** (body) — both used in the
original deck, both self-hosted via `@fontsource` so there is no request to
Google and no third-party tracking.

The logo is not a CSS approximation: it was extracted as a real vector path
from the PDF and lives in `src/components/ArchMark.jsx`.

## Motion

| Effect | Where | Notes |
| --- | --- | --- |
| Preloader | `Preloader.jsx` | 2.0s, plays on **every** load. Outline draws → fills amber → wordmark rises → panel wipes up. Beats are placed at absolute times in the timeline; change the last one to retime the whole thing. |
| Smooth scroll | Lenis | Desktop pointers only |
| Hero pin | `useHeroPin()` | The one pinned moment: hero holds while its content scrubs away. Desktop ≥1024px only. |
| Hero mark idle | `Hero.jsx` | The gate mark floats and rotates gently on a loop, with a glow breathing on the same clock. Starts after the entrance lands. |
| Hero mark tilt | `Hero.jsx` | The mark leans in 3D toward the cursor. Desktop pointers only; resets when the pointer leaves the hero. |
| Scroll reveals | `[data-reveal]` | Variant vocabulary, below |
| Parallax | `[data-parallax="0.22"]` | Depth factor. Optional `data-parallax-scale="1.12"` lets a layer breathe as it drifts. |
| Magnetic CTA | `[data-magnetic]` | Two per page, desktop only |

### Reveal variants

Each section uses a different one, so scrolling the page isn't the same fade six
times. Set via the attribute's value; add `data-stagger={i}` to sequence siblings.

| Value | Motion | Used by |
| --- | --- | --- |
| *(empty)* | Fade + rise | Body copy, form fields, footer |
| `lines` | Each line rises out from behind its own mask | All section `<h2>`s |
| `pop` | Scale + rise, lands rather than appears | Why Us cards, About stats |
| `wipe` | Blind lifting from the bottom edge | About image panel |
| `iris` | Circle opening out from the icon | Products grid tiles |
| `slide` | Slides in from the text's start edge, slight overshoot | Identity colour swatches |

Arabic headlines split **line-by-line, never letter-by-letter** — splitting
Arabic into characters breaks the cursive joins between letters. `lines` uses
GSAP SplitText (free since 3.13) and reverts the split once it has played, so
no stale line boxes survive a resize or language switch.

Clip-path variants clear their clip on completion: a circle large enough to
cover a wide tile still cuts the corners off a tall one, and a lingering clip
would also crop the element's hover state.

Everything respects `prefers-reduced-motion`: Lenis and GSAP never start, and
the CSS force-reveals anything that would otherwise wait on a scroll trigger.

## Verified

Lighthouse, production build, mobile emulation:

| Performance | Accessibility | Best practices | SEO |
| --- | --- | --- | --- |
| 92 | 100 | 100 | 100 |

CLS 0.001 · TBT 20 ms · LCP 2.7 s. The hero pin adds no layout shift.

Visual QA across both languages and both widths:

```bash
node scripts/shots.mjs http://localhost:5173 ./shots ar
node scripts/shots.mjs http://localhost:5173 ./shots en
```

---

## ⚠️ Replace before launch

1. **Email address** — `src/content.js` → `CONTACT.email` is a placeholder
   (`info@makhazin.ly`). The brand deck says only "أضف البريد الإلكتروني".
2. **Product categories** — the six categories in `content.js` → `products.items`
   were derived from the brainstorm mind-map in the deck. Confirm they match
   what Makhazin actually imports.
3. **Contact form has no backend.** It currently opens the visitor's mail client
   via `mailto:`. For a real inbox, wire the `onSubmit` in `Contact.jsx` to
   Formspree, Resend, or a Vercel serverless function.
4. **Domain** — `makhazin.ly` is assumed throughout `index.html`,
   `robots.txt`, and `sitemap.xml`. Update if the real domain differs.
5. **`og-image.png`** is referenced but not present. Add a 1200×630 share image
   to `public/`.
6. **Photography** — the About panel uses a generated motif. If real warehouse,
   port, or product photos exist, they will land better than the placeholder.
