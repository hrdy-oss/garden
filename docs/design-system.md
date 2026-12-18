# Design system

Tokens live in `frontend/src/styles/index.css` under `@theme`. Use the Tailwind names below, never raw hex values.

## Colors

| Token | Hex | Use |
| --- | --- | --- |
| `forest` | #164B35 | Primary buttons, brand, key navigation |
| `deep` | #103B2C | Footer and dark sections |
| `sage` | #A8BDA7 | Decorative accents |
| `soft` | #EAF1E8 | Information backgrounds |
| `warm` | #FAFAF6 | Page background |
| `gold` | #C8A66A | Small highlights, ratings, active nav underline |
| `charcoal` | #252B27 | Primary text |
| `muted` | #727D74 | Secondary text |
| `line` | #E3E9E1 | Borders |

## Typography

- Headlines: Playfair Display (`font-display`)
- Body and UI: DM Sans (`font-sans`)

Loaded from Google Fonts in `index.html`. Falls back to system serif/sans if the request fails.

## Layout and spacing

- Content container: max 1440px, horizontal padding 20px (mobile), 32px (tablet), 64px (desktop)
- Sections: `py-16` / `md:py-24` / `lg:py-28`
- Radius: 8px for buttons and inputs, 16px for cards
- Touch targets are at least 44px (`min-h-11`, `size-11`)

## Components

Layout: `PublicLayout`, `Navbar`, `Footer`, `PageContainer`, `SectionContainer`, `PageTransition`.
UI: `Button`, `Badge`, `Input`, `SearchInput`, `Select`, `IconButton`, `Card`, `Skeleton`, `Divider`, `LoadingState`, `EmptyState`.
Botanical: `BotanicalImage`, `PlantCategoryBadge`, `RatingStars`, `BotanicalSectionHeading`.

The input, card, skeleton, state and botanical components are built but not yet used on any page.

## Breakpoints

Tailwind defaults: `md` 768px, `lg` 1024px. Designed for 375px and up.

## Motion

Presets in `src/lib/motion.ts`: `fadeIn`, `fadeUp`, `stagger`, `hoverLift`. Page transition is a short fade-up. Keep movement subtle and never delay essential content.

Reduced motion is handled twice: `MotionConfig reducedMotion="user"` for `motion` animations and a `prefers-reduced-motion` rule in CSS for transitions.

## Accessibility

Skip-to-content link, visible `:focus-visible` outline, `aria-expanded` and `aria-controls` on the mobile menu button, Escape closes the menu.
