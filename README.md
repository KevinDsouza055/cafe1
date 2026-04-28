# MyCafe — Luxury Cinematic Café Website

A premium, award-winning style café frontend built with **React + Vite + TypeScript + Tailwind CSS**, featuring GSAP scroll animations, Lenis smooth scroll, Framer Motion, and a fully interactive cart/checkout experience.

## ✨ Features

- Cinematic hero with looping coffee-pour video
- Lenis inertial smooth scrolling
- GSAP ScrollTrigger pinned horizontal "Featured" carousel
- Filterable menu (Coffee / Desserts / Specials) with Framer Motion
- Interactive cart drawer + multi-step checkout (UI only)
- Luxury design system: espresso / mocha / cream / gold palette
- Glassmorphism, grain texture, gold gradients, micro-interactions
- Intro preloader animation
- Fully responsive (mobile → desktop)
- SEO: Open Graph, Twitter cards, JSON-LD schema

## 🧱 Tech Stack

- React 18 + Vite 5 + TypeScript 5
- Tailwind CSS v3 + shadcn/ui
- GSAP + ScrollTrigger
- Lenis (smooth scroll)
- Framer Motion
- Zustand (cart state)
- React Router

## 📁 Project Structure

```
mycafe/
├── index.html                 # SEO meta + JSON-LD schema
├── package.json
├── vite.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── postcss.config.js
├── public/
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── index.css            # Design system (HSL tokens)
    ├── assets/              # Images + hero video
    ├── components/
    │   ├── Navbar.tsx
    │   ├── Hero.tsx
    │   ├── About.tsx
    │   ├── Menu.tsx
    │   ├── Featured.tsx     # GSAP pinned horizontal scroll
    │   ├── Testimonials.tsx
    │   ├── Footer.tsx
    │   ├── CartDrawer.tsx
    │   ├── Checkout.tsx
    │   ├── FloatingCart.tsx
    │   ├── Preloader.tsx
    │   └── ui/              # shadcn/ui primitives
    ├── hooks/
    │   └── useLenis.ts
    ├── store/
    │   └── cart.ts          # Zustand store + MENU data
    └── pages/
        ├── Index.tsx
        └── NotFound.tsx
```

## 🚀 Setup & Run

### Prerequisites
- Node.js 18+ (or Bun 1.0+)

### Install & Run (Bun — recommended)

```bash
bun install
bun run dev
```

### Install & Run (npm)

```bash
npm install
npm run dev
```

### Install & Run (pnpm / yarn)

```bash
pnpm install && pnpm dev
# or
yarn && yarn dev
```

Dev server runs at **http://localhost:8080**

## 🏗️ Build for Production

```bash
bun run build      # or: npm run build
bun run preview    # preview production build
```

Output is emitted to `dist/`.

## 🧪 Scripts

| Command | Description |
|---|---|
| `dev` | Start Vite dev server (port 8080) |
| `build` | Production build |
| `preview` | Preview production build |
| `lint` | Run ESLint |
| `test` | Run Vitest |

## 🎨 Customization

- **Colors / tokens** → `src/index.css` (`:root` HSL variables)
- **Fonts** → Cormorant Garamond (serif) + Inter (sans), loaded via Google Fonts in `src/index.css`
- **Menu items** → `src/store/cart.ts` (edit the `MENU` array)
- **SEO metadata** → `index.html`

## 📝 Notes

- The hero video lives at `src/assets/hero-video.mp4`.
- Checkout is **UI-only** (no backend). To wire payments, connect a backend and integrate Stripe.
- All colors are HSL-based semantic tokens — do not hardcode colors in components.

## 📄 License

MIT — use freely for personal and commercial projects.
