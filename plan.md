# Project: Wedding Invitation Website (Next.js, fully static)

Build a single-page, mobile-first wedding invitation website for a friend's wedding.
It is shared as a link on WhatsApp, so it must look perfect on phones and have a great link preview.

This phase is 100% STATIC: no database, no backend, no forms, no server actions, no API routes, no env secrets.

IMPORTANT: The design must be ORIGINAL. Do not copy any existing invitation template
(no swan imagery, no floral frame copied from other products). Create our own visual identity.

## Tech Stack
- Next.js 15 (App Router) + TypeScript (strict)
- `output: "export"` in next.config (static HTML export), `images: { unoptimized: true }`
- TailwindCSS
- Framer Motion (animations)
- Lucide Icons
- Deploy target: Vercel (static)
- Package manager: pnpm

## Design Direction
- Mood: classic, elegant, calm. Ivory paper feel with soft gold accents.
- Palette (define as Tailwind theme tokens):
  - ivory: #FBF7F0 (background)
  - cream: #F3EBDD (cards/sections)
  - gold: #B8955A (accents, dividers, buttons)
  - gold-dark: #8C6D3C (hover)
  - ink: #3A3128 (text)
  - muted: #7A6E62 (secondary text)
- Motif: thin gold line-art arch (SVG we draw ourselves) framing the hero and section headings,
  plus a subtle paper grain texture (CSS noise or a tiny tiled PNG).
- Fonts (next/font/google):
  - Arabic display: "Aref Ruqaa" (names, big headings)
  - Arabic body: "Amiri" or "Noto Naskh Arabic"
  - Latin headings: "Cormorant Garamond" (uppercase, letter-spaced)
- Direction: dir="rtl", lang="ar". English text inside it gets dir="ltr" where needed.
- Respect prefers-reduced-motion (disable non-essential animations).

## Single Source of Truth: config
Create `src/config/wedding.ts` exporting a typed `wedding` object. ALL content comes from here,
no hardcoded text in components. Use placeholder values for now:

```ts
export const wedding = {
  siteUrl: "https://example.vercel.app",
  groom: { ar: "اسم العريس", en: "Groom" },
  bride: { ar: "اسم العروسة", en: "Bride" },
  dateISO: "2026-12-31T19:00:00+02:00", // Africa/Cairo
  dateDisplayAr: "الخميس ٣١ / ١٢ / ٢٠٢٦",
  timeDisplayAr: "السابعة مساءً",
  opening: {
    ar: "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً",
    ref: "سورة الروم - ٢١",
  },
  welcomeMessage: "placeholder welcome message",
  families: {
    groomSide: "عائلة ...",
    brideSide: "عائلة ...",
  },
  venue: {
    name: "اسم القاعة",
    address: "العنوان",
    mapsUrl: "https://maps.google.com/?q=...",
    embedUrl: "https://www.google.com/maps/embed?pb=...",
    image: "/images/venue.jpg",
  },
  photos: ["/images/couple-1.jpg", "/images/couple-2.jpg"],
  music: { src: "/audio/song.mp3", enabled: true },
  seo: {
    title: "دعوة زفاف ... و ...",
    description: "يسعدنا حضوركم",
    ogImage: "/og.jpg",
  },
} as const;
```

## Page Sections (in order)
1. **Envelope / Intro screen** (full-screen overlay)
   - Couple names, date, and a "اضغط لفتح الدعوة" button.
   - On tap: envelope/arch opening animation, overlay fades out, page unlocks scroll,
     AND background music starts (this tap is what makes audio autoplay allowed on mobile).
   - Lock body scroll until opened.
2. **Hero**: arch frame, names in Aref Ruqaa, "&" ornament, date.
3. **Opening verse**: verse + reference, gold divider (our own SVG).
4. **Countdown**: days / hours / minutes / seconds to `dateISO`.
   - Compute on client only (avoid hydration mismatch). After the date passes, show "تم الزفاف 🤍" message.
5. **Save the Date**: Arabic date + time, photo(s) with soft fade-in.
   - "أضف للتقويم" button: generate the .ics file on the client (Blob + download), no API route.
6. **Welcome message** from the couple.
7. **Families**: both family names, elegant two-column layout (stacks on mobile).
8. **Venue**: image, name, address, embedded Google Map (lazy loaded iframe),
   "افتح في خرائط جوجل" button.
9. **Footer**: small thank-you line ("في انتظاركم" style closing).

Each section animates in on scroll (Framer Motion `whileInView`, once: true, subtle fade + translateY).

## Music Player
- Floating round button (bottom-left in RTL) to play/pause with a subtle pulse state.
- Starts after the intro tap. Volume ~0.5, loops.
- If `music.enabled` is false, hide it completely.

## SEO / WhatsApp Preview
- Metadata from config (title, description, openGraph, twitter card), `metadataBase` from `wedding.siteUrl`.
- OG image 1200x630 (placeholder in /public for now) so the WhatsApp link preview looks good.
- Favicon: small gold ring/heart icon.

## Folder Structure
```
src/
  app/
    layout.tsx
    page.tsx
  components/
    intro-envelope.tsx
    hero.tsx
    verse.tsx
    countdown.tsx
    save-the-date.tsx
    welcome.tsx
    families.tsx
    venue.tsx
    footer.tsx
    music-player.tsx
    ornaments/arch.tsx
    ornaments/divider.tsx
    section.tsx (shared animated wrapper)
  config/wedding.ts
  lib/ics.ts (client-side .ics generator)
public/
  images/  audio/  og.jpg
```

## Quality Requirements
- Mobile-first, test at 360px, 390px, 430px widths; looks good on desktop too (centered max-w ~ 480-560px card feel).
- Lighthouse: Performance 90+, Accessibility 95+.
- Compress images (webp, max ~1600px wide) since next/image optimization is off in static export.
- Venue map iframe loading="lazy".
- All buttons have accessible labels; color contrast passes AA (check gold on ivory, darken if needed).
- No hydration warnings in console.
- `pnpm lint` and `pnpm build` pass with zero errors, and `out/` folder is generated.

## Execution Order
1. Scaffold project, static export config, Tailwind theme tokens, fonts, RTL layout, config file.
2. Build ornaments (arch + divider SVGs) and the shared Section wrapper.
3. Build all sections + music player with placeholder content. Run dev server so I can review.
4. ICS download, SEO metadata, OG image.
5. Final pass: responsiveness, reduced motion, accessibility, static build check.
6. Write README with: how to edit `wedding.ts`, how to add photos/music, how to deploy on Vercel.

Stop after step 3 and wait for my review before continuing.