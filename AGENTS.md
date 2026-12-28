# Project rules

- Public subpages share a top-aligned, non-repeating background through the route-aware wrapper in App and the main selector in global CSS; introductory sections must not cover it with old media, while homepage, admin, and lower photo bands retain their own backgrounds.

- The discovery booking page uses `/call`; keep `/demo` as a redirect so existing links continue to work.
- Discovery Call renders its admin-managed calendar through the fixed-page `get_discovery_call_embed` RPC, keeping general page settings private.

- Home hero logo background (`src/components/LogoMarquee.tsx`) computes its tilted rows at runtime from the hero size and each logo's aspect ratio (`src/components/logo-ratios.ts`), so no logo ever appears twice on screen. When adding or removing logo files, regenerate the ratio entries too, or widths are guessed and repeats can appear.
- Home page service cards and their "How it Works" popups load from the `home_services` table (edited in admin > Home), not from code, so copy changes there never need a code edit.
- `src/lib/dom-guard.ts` (installed first in `src/main.tsx`) makes `removeChild`/`insertBefore` tolerant of nodes moved by browser extensions or third-party widgets, so those never blank the whole site. Keep it installed before React renders.
- Home page sections live in `src/components/home/` and are scoped by the `home-2027` class on `<main>` (styles and `home-*` color tokens in `src/index.css` / `tailwind.config.ts`); plan prices and bundle math live in `src/lib/home-plans.ts` with tests, so pricing changes happen in one place. The older home components (LogoMarquee, ServiceCards, Testimonials) are kept but no longer rendered on the home page.
- Public-site primary and secondary buttons are the `Cta` and `Ghost` link components in `src/components/home/HomeUi.tsx` (styles under `.home-btn` in `src/index.css`), so the look and hover effects change in one place; the shadcn `Button` is for the admin only.
