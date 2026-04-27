# Tech Spec — Ahmed Mansour Portfolio

## Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| react | ^18.3 | UI framework |
| react-dom | ^18.3 | React DOM renderer |
| vite | ^6.0 | Build tool |
| @vitejs/plugin-react | ^4.3 | Vite React plugin |
| tailwindcss | ^4.0 | Utility CSS |
| @tailwindcss/vite | ^4.0 | Tailwind Vite integration |
| gsap | ^3.12 | Animation engine, ScrollTrigger, SplitText |
| lenis | ^1.1 | Smooth scroll |
| lucide-react | ^0.460 | Icon library |
| three | ^0.170 | 3D engine (for gradient mesh background) |
| @react-three/fiber | ^8.17 | React renderer for Three.js |
| @react-three/drei | ^9.114 | R3F helpers (shaderMaterial) |
| typescript | ^5.6 | Type safety |
| @types/react | ^18.3 | React type definitions |
| @types/react-dom | ^18.3 | ReactDOM type definitions |
| @types/three | ^0.170 | Three.js type definitions |

---

## Component Inventory

### Layout (shared across page)

| Component | Source | Reuse | Notes |
|-----------|--------|-------|-------|
| Navbar | Custom | Global | Fixed top, frosted glass, active-section tracking via IntersectionObserver |
| Footer | Custom | Global | Thin divider + 3-column mono credits |
| CustomCursor | Custom | Global | Desktop only, 12px circle with mix-blend-mode:difference, scales on interactive hover |
| SmoothScrollProvider | Custom (wraps Lenis) | Global | Initializes Lenis, exposes instance via context for scrollTo calls |
| SectionReveal | Custom | All sections | Reusable wrapper: label fade → heading slide-up → content stagger via GSAP ScrollTrigger |

### Sections (page-specific, used once each)

| Component | Notes |
|-----------|-------|
| HeroSection | Full-viewport, split layout, metadata + name + CTAs |
| AboutSection | Asymmetric 40/60 columns, pull quote + body + key facts |
| ExperienceSection | Dark gradient bg, vertical timeline with alternating cards |
| SkillsSection | 4-column card grid, DNS records special gradient strip |
| CertificationsSection | Vertical accent bar, stacked cert cards, education block |
| AchievementsSection | Full refraction gradient bg, 3 stat counters + 2 highlight cards |
| ContactSection | Two-column, contact form + language progress bars + decorative circle |

### Reusable Components

| Component | Source | Used By | Notes |
|-----------|--------|---------|-------|
| RefractionGradient | Custom | ~10 locations | CSS gradient + animation. Applied via class, not a wrapper. Single source of truth in CSS/Tailwind config |
| FloatingTextRings | Custom | HeroSection | 3 SVG textPath rings with CSS 3D rotation animations |
| StatCounter | Custom | AchievementsSection | GSAP-driven number count-up with ScrollTrigger |
| ProgressBar | Custom | ContactSection | Width transition triggered by IntersectionObserver .in-view class |
| PillButton | Custom | Navbar, Hero, Contact | Two variants: outline-black + gradient-fill |
| SkillTag | Custom | SkillsSection | Pill with hover gradient fill transition |
| TimelineCard | Custom | ExperienceSection | Left/right alternating layout |
| CertificationCard | Custom | CertificationsSection | Horizontal card with colored accent border |

### Hooks

| Hook | Purpose |
|------|---------|
| useScrollReveal | IntersectionObserver wrapper that adds/removes .in-view class for CSS-triggered animations |
| useLenis | Access Lenis instance from context for programmatic scrollTo |
| useMediaQuery | Detect mobile (<768px) and tablet (<1024px) for responsive behavior |

---

## Animation Implementation

| Animation | Library | Approach | Complexity |
|-----------|---------|----------|------------|
| Refraction gradient rotation | CSS only | keyframes gradient-rotate, background-position shift | Low |
| Floating text rings | CSS only | 3 SVG elements with CSS 3D rotateZ keyframes (ring-spin, ring-spin-reverse) | **High** |
| Hero entrance sequence | GSAP timeline | Staggered: name translate+opacity → metadata fade → CTAs fade → rings delayed start | Medium |
| Section reveal pattern | GSAP ScrollTrigger | Reusable timeline per section: label fade, heading slideY, content stagger | Medium |
| Stats counter | GSAP ScrollTrigger | textContent tween from 0 to target with snap:{textContent:1} | Low |
| Progress bars | CSS + IntersectionObserver | .in-view class triggers width transition to CSS var --target-width | Low |
| Timeline line draw | GSAP ScrollTrigger | scaleY from 0→1 on the center line, 1s ease-smooth | Low |
| Timeline cards stagger | GSAP ScrollTrigger | Left cards from -60px x, right from +60px x, 0.2s stagger | Medium |
| Skill tags stagger | GSAP ScrollTrigger | Secondary stagger within card entrance, 0.05s per tag | Low |
| Certification cards slide | GSAP ScrollTrigger | From right -40px x, 0.15s stagger | Low |
| Accent bar grow | GSAP ScrollTrigger | scaleY 0→1, 1.2s | Low |
| Custom cursor | GSAP quickTo | Follow mouse with 0.15s delay, scale on interactive hover | Medium |
| Navbar scroll | Native + CSS | Toggle opaque bg + border via scroll listener at 100px threshold | Low |
| Smooth scroll | Lenis | Global instance, all anchor links call lenis.scrollTo with -80 offset | Low |
| Availability dot pulse | CSS only | keyframes scale+opacity, 2s infinite | Low |
| Scroll indicator bounce | CSS only | keyframes translateY, 2s infinite | Low |
| Button hover | CSS only | filter saturate, scale 1.02, box-shadow transition | Low |
| Skill tag hover | CSS only | background gradient fill, color transition 0.3s | Low |
| Decorative circle rotation | CSS only | refraction gradient with rotate keyframes | Low |

---

## State & Logic

### Lenis Integration Pattern
Lenis must be initialized once at the app root and its instance shared via React context. All internal anchor navigation (navbar links, hero CTAs) must call `lenis.scrollTo(targetElement, { offset: -80 })` — never use native `scrollIntoView`. The Lenis RAF loop connects to GSAP's ticker via `gsap.ticker.add((time) => lenis.raf(time * 1000))`.

### Active Section Tracking
IntersectionObserver on each section (threshold ~0.3, rootMargin matching navbar height). Observer updates a single shared state (currentSectionId) consumed by Navbar for active link highlighting. Debounce not needed — IntersectionObserver is already throttled.

### Responsive Ring Repositioning
FloatingTextRings reads mobile state from useMediaQuery. On <768px: container scales to min(70vw, 50vh), repositions to bottom-right via absolute positioning, opacity reduces to 0.3. Desktop: centered right half of hero at min(45vw, 45vh). This is a layout swap, not a resize — handled at component level.

### Stat Counter Suffix Handling
Three stats use "%" suffix; the "90%+" variant needs "%+" suffix. The GSAP onUpdate callback branches on a data-suffix attribute. This logic lives inside StatCounter component, not duplicated.

---

## Other Key Decisions

### Three.js Usage
The design calls for a refraction gradient background in the Experience and Achievements sections. Instead of static CSS gradients, a WebGL gradient mesh (via @react-three/fiber) will be used — a fullscreen plane with a custom fragment shader that blends the 5 color stops with organic noise distortion. This creates the "flowing texture" effect described in the design. A single GradientMesh component accepts color stops and opacity as props and renders behind section content via absolute positioning with z-index layering.

### Typography Strategy
Instrument Serif (400) and Fragment Mono (400) load via Google Fonts `<link>` in index.html. PP Neue Montreal is premium and unavailable — Inter (available via Google Fonts or system) serves as the sans-serif stack: `"Inter", "Helvetica Neue", Arial, sans-serif`. All three font families loaded at page start to prevent FOUT.

### No Routing
Single-page site with 7 anchor-linked sections. No router needed. All navigation is smooth-scroll between sections.

### Form Handling
The contact form has no backend. On submit, show a toast/inline message: "Thank you for reaching out! I will get back to you soon." No API calls, no form service integration.
