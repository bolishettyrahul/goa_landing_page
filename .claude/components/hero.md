# Component: GoaparadiseHero

## Purpose
Full-viewport cinematic hero that is the first thing visitors see. Captures ocean vibes, party energy, and tropical wanderlust to emotionally pull visitors into booking a trip to Goa.

## Framework
React 18 / Next.js 14 (App Router) · Framer Motion 11 · Tailwind CSS 3.4 · shadcn/ui structure

## Visual Style
- **Layout:** Full-viewport (`100vh`), layered parallax composition
- **Mood:** Cinematic tropical — golden-hour warmth to neon nightlife energy
- **Background:** Uploaded Goa beach/ocean image with slow Ken Burns zoom + gradient scrim overlay (deep ocean blue → sunset gold → neon pink)
- **Midground:** Bold headline with staggered word-by-word Framer Motion reveal, plus ambient bokeh/light-flare particles
- **Foreground:** Palm leaf silhouettes framing edges with faster parallax rate

### Color Palette
| Token | Hex | Usage |
|-------|-----|-------|
| Ocean Teal | `#0EA5E9` | Links, accents, glow |
| Sunset Orange | `#F97316` | Primary CTA gradient start, warm accents |
| Party Neon Pink | `#EC4899` | Primary CTA gradient end, hover glow |
| Sand Gold | `#FBBF24` | Logo gradient, accent word, focus rings |
| Deep Night | `#0F172A` | Scrim overlays, navbar solid state |

### Typography
- **Display / Headline:** Space Grotesk — bold, large, punchy
- **Accent script:** Caveat or Dancing Script — for "Goa", "Vibe", "Paradise"
- **Body:** Inter — clean sans-serif

## Content
> Source: `goa.md` opening section

**Headline:** `Feel the` **Goa** *(accent word in script font with gold gradient)*
**Subheadline:** `Sun. Sand. Beats. Paradise.`
**Primary CTA (solid gradient):** `Start Your Adventure`
**Secondary CTA (ghost glass):** `Watch the Vibe ▶` → opens video modal
**Stat strip (glassmorphism):** `365 Days of Sun ☀️` · `100+ Beaches 🏖️` · `Endless Nights 🎶`

## Layout Description

```
┌───────────────────────────────────────────────────────┐
│ NAVBAR: [GOA logo]  Beaches  Nightlife  Culture  [CTA]│ ← transparent → glass on scroll
│                                                       │
│  🌴                                              🌴  │ ← palm silhouettes (foreground)
│                                                       │
│              Feel the  *Goa*                          │ ← staggered word reveal
│         Sun. Sand. Beats. Paradise.                   │
│                                                       │
│     [ Start Your Adventure ]  [ Watch the Vibe ▶ ]   │
│                                                       │
│   ✦  ·  ✦    ·   ✦    ·  ✦                          │ ← bokeh particles (floating)
│                                                       │
│  ┌─── glassmorphism stat strip ────────────────────┐  │
│  │ ☀️ 365 Days of Sun │ 🏖️ 100+ Beaches │ 🎶 Endless│  │
│  └─────────────────────────────────────────────────┘  │
└───────────────────────────────────────────────────────┘
        ↑ Hero beach image with Ken Burns zoom + gradient scrim (background)
```

## Behavior Flow
1. **Page load** → skeleton shimmer + wave CSS animation as progress indicator
2. **Image loaded** → full hero fades in with cinematic slow zoom-out reveal
3. **Headline** → staggered word-by-word (y:40→0, opacity:0→1, spring, 0.1s stagger)
4. **Scroll** → parallax layers shift (bg slowest, content mid, palms fastest)
5. **Hover CTA** → pulsing glow + gradient shift (sunset orange → tropical pink), `scale: 1.05`
6. **Click primary CTA** → smooth scroll to next section
7. **Click secondary CTA** → open video modal with focus trap
8. **Navbar on scroll** → transparent → frosted glass (`bg-white/10 backdrop-blur-xl`)

## Responsive Behavior
- **Mobile (<640px):** Stacked layout, full-bleed image, text centered, CTAs full-width, navbar → hamburger with slide-in drawer, particles reduced
- **Tablet (md: 768px):** Two-column stat strip, slightly larger type, buttons side-by-side
- **Desktop (lg: 1024px+):** Full parallax active, wide navbar, hover effects enabled, particle count increases

## Animations (Framer Motion)
| Element | Animation | Details |
|---------|-----------|---------|
| Hero text | Staggered word reveal | `y: 40→0`, `opacity: 0→1`, spring physics, 0.1s stagger |
| Parallax | `useScroll` + `useTransform` | bg: 30% shift, content: 15%, foreground: -5% |
| CTA button | `whileHover` scale + glow | `scale: 1.05`, `boxShadow` neon glow |
| Navbar | Background opacity + blur | Triggers at `scrollY > 50` |
| Particles | Random drift loop | x±50px, y±30px, duration 5–15s, `repeat: Infinity` |
| Page entry | Fade + zoom out | `opacity: 0→1`, `scale: 1.05→1`, 1.2s ease-out |

## States
- **Loading:** Skeleton shimmer over hero area + pulsing logo + wave CSS progress
- **Error:** Inline subtle toast: "Couldn't load paradise... try refreshing"
- **Empty:** N/A (static landing — always has content)

## Accessibility (WCAG 2.1 AA)
- Keyboard navigation: Tab/Enter/Escape for all interactive elements and video modal
- Screen reader: `aria-label` on CTAs + hero section, `alt` on all images, `role="banner"` on nav, `role="dialog"` on modal
- Focus: Visible rings styled with `#FBBF24` (sand gold), focus trap in video modal
- Color contrast: 4.5:1+ on all text — enforced via dark gradient scrim behind text
- `prefers-reduced-motion`: Disable parallax, particles, stagger — static layout with simple fade only

## Integration

### Prerequisites
- shadcn project structure with `/components/ui/` path
- Tailwind CSS 3.4+
- TypeScript
- If missing, set up via `npx shadcn@latest init`

### File placement
```
components/ui/goa-paradise-hero.tsx
```

### NPM dependencies
```bash
npm install framer-motion @paper-design/shaders-react
```

### Image setup
Place uploaded reference images in `public/images/`:
```
public/images/hero-beach.jpg    ← turquoise beach with colorful shacks & palms
public/images/hero-sunset.jpg   ← palm-lined road at golden sunset
public/images/hero-ocean.jpg    ← emerald coastline with rocky hills
```

### Usage
```tsx
// app/page.tsx
import GoaparadiseHero from "@/components/ui/goa-paradise-hero";

export default function Home() {
  return (
    <GoaparadiseHero
      headline="Feel the"
      accentWord="Goa"
      subheadline="Sun. Sand. Beats. Paradise."
      heroImageSrc="/images/hero-beach.jpg"
      onCtaPrimaryClick={() =>
        document.getElementById("beaches")?.scrollIntoView({ behavior: "smooth" })
      }
    />
  );
}
```

### Props interface
| Prop | Type | Default |
|------|------|---------|
| `headline` | `string` | `"Feel the"` |
| `accentWord` | `string` | `"Goa"` |
| `subheadline` | `string` | `"Sun. Sand. Beats. Paradise."` |
| `ctaPrimaryLabel` | `string` | `"Start Your Adventure"` |
| `ctaSecondaryLabel` | `string` | `"Watch the Vibe ▶"` |
| `showParticles` | `boolean` | `true` |
| `particleCount` | `number` | `30` |
| `heroImageSrc` | `string` | `"/images/hero-beach.jpg"` |
| `heroImageAlt` | `string` | `"Sunset over Goa beach..."` |
| `stats` | `Stat[]` | 3 default stats |
| `navLinks` | `NavLink[]` | 4 default links |
| `logoText` | `string` | `"GOA"` |
| `onCtaPrimaryClick` | `() => void` | `undefined` |
| `onCtaSecondaryClick` | `() => void` | opens video modal |

## Sub-components (all inlined in single file)
- `Navbar` — fixed, transparent → glassmorphism, hamburger on mobile
- `ParticleField` — floating bokeh/light-flare particles
- `HeroSection` — parallax layers + content + Ken Burns background
- `StatStrip` — glassmorphism card strip at bottom
- `CTAButton` — ghost and solid variants with glow hover
- `VideoModal` — AnimatePresence modal with focus trap
- `PalmSilhouettes` — SVG foreground decoration
- `HeroSkeleton` — loading state

## Notes
- GPU-accelerated parallax via `transform` only (no layout shifts)
- Particles are randomized at mount via `useMemo` (no re-renders)
- Video modal locks body scroll and traps focus
- Ken Burns zoom is CSS-driven via Framer Motion `useTransform`
- `fetchPriority="high"` on hero image for LCP optimization
