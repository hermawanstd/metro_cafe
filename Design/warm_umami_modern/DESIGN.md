---
name: Warm Umami Modern
colors:
  surface: '#fcf9f4'
  surface-dim: '#dcdad5'
  surface-bright: '#fcf9f4'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3ee'
  surface-container: '#f0ede9'
  surface-container-high: '#ebe8e3'
  surface-container-highest: '#e5e2dd'
  on-surface: '#1c1c19'
  on-surface-variant: '#50443f'
  inverse-surface: '#31302d'
  inverse-on-surface: '#f3f0eb'
  outline: '#82746f'
  outline-variant: '#d3c3bc'
  surface-tint: '#755849'
  primary: '#241006'
  on-primary: '#ffffff'
  primary-container: '#3b2418'
  on-primary-container: '#ac8979'
  inverse-primary: '#e5beac'
  secondary: '#b51c12'
  on-secondary: '#ffffff'
  secondary-container: '#d83829'
  on-secondary-container: '#fffbff'
  tertiary: '#221200'
  on-tertiary: '#ffffff'
  tertiary-container: '#3e2400'
  on-tertiary-container: '#bc8642'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdbcb'
  primary-fixed-dim: '#e5beac'
  on-primary-fixed: '#2b160b'
  on-primary-fixed-variant: '#5c4133'
  secondary-fixed: '#ffdad5'
  secondary-fixed-dim: '#ffb4a8'
  on-secondary-fixed: '#410000'
  on-secondary-fixed-variant: '#930001'
  tertiary-fixed: '#ffddb9'
  tertiary-fixed-dim: '#f8bb72'
  on-tertiary-fixed: '#2b1700'
  on-tertiary-fixed-variant: '#663e00'
  background: '#fcf9f4'
  on-background: '#1c1c19'
  surface-variant: '#e5e2dd'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '800'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 34px
    fontWeight: '800'
    lineHeight: 42px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.015em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 26px
    fontWeight: '700'
    lineHeight: 34px
    letterSpacing: -0.015em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
  label-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 11px
    fontWeight: '700'
    lineHeight: 14px
    letterSpacing: 0.04em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1rem
  gutter-md: 1.5rem
  gutter-lg: 2rem
  margin: 1rem
  margin-md: 2rem
  margin-lg: 3.5rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system captures the sensory synergy of a vibrant specialty coffee bar and an artisanal Japanese ramen kitchen. It blends Indonesian communal warmth ("nongkrong" and family hospitality) with Japanese visual precision and minimalist cafe aesthetics. 

The aesthetic style is **Warm Tactile Modernism**:
- Natural, culinary-inspired tonal layering that evokes steamed milk, rich roasted espresso beans, and simmered ramen broth.
- Organic softness with friendly geometric clarity, steering away from sterile corporate SaaS while avoiding cluttered rustic tropes.
- Welcoming, community-first accessibility crafted specifically to resonate equally with students hunting for fast Wi-Fi and power outlets, remote workers needing quiet corners, and families seeking comfortable weekend dining.

## Colors

The palette is anchored in rich, culinary hues structured to direct visual appetites and focus user interaction:

- **Primary (`#3B2418` - Roasted Espresso):** Used for primary typography, authoritative brand headers, active tab indicators, and grounding structural surfaces.
- **Secondary (`#D93829` - Broth Vermilion):** High-energy Japanese accent used for order actions, promotional tags, spicy indicators, and primary callouts.
- **Tertiary (`#D49B55` - Boba Caramel / Toasted Malt):** Warms interactive states, highlights student-friendly badges, and accents specialty milk teas.
- **Supportive Botanical (`#4E7758` - Matcha Sage):** Used for lifestyle indicators like high-speed Wi-Fi, eco-friendly messaging, and direct WhatsApp contact actions.
- **Neutral Ground (`#FAF7F2` - Steamed Cream Base):** Canvas background preventing screen fatigue, paired with `#F4EFE6` for elevated surface containers and `#2D3139` for crisp secondary body text.

## Typography

The design system utilizes **Plus Jakarta Sans** uniformly across display, body, and label roles. Its geometric build, open apertures, and subtle contemporary humanist warmth create clear legibility for Indonesian and English bilingual menus while maintaining modern cafe sophistication.

- **Headlines & Display:** Set tightly with negative letter-spacing and strong weights (`700` and `800`) to evoke the impact of artisan culinary signage.
- **Body:** Kept at a solid `400` weight with generous line height for effortlessly skimming ramen ingredients, broth profiles, and seating amenities.
- **Labels & Badges:** Use `600` and `700` weights with slight tracking expansion to ensure high legibility at micro-scales on mobile food ordering interfaces.

## Layout & Spacing

The layout is built around a flexible 12-column grid on desktop and tablet, collapsing to a fluid 4-column structure on mobile devices:

- **Breakpoints:**
  - **Mobile:** `< 640px` (4 columns, `margin: 1rem`, `gutter: 1rem`)
  - **Tablet:** `640px - 1024px` (8 columns, `margin: 2rem`, `gutter: 1.5rem`)
  - **Desktop:** `> 1024px` (12 columns, max-width `1280px`, `margin: 3.5rem`, `gutter: 2rem`)
- **Spacing Rhythm:** Strictly leverages multiples of 4px/8px to ensure harmonious proportion between photography-dense menu grids, amenity tiles, and reservation forms.

## Elevation & Depth

Visual hierarchy uses warm, food-safe ambient illumination rather than cold, clinical drop shadows:

- **Base Layer (Flat Canvas):** `#FAF7F2` handles global app backgrounds without elevation.
- **Surface Elevation 1 (Card & Tile Rest):** `#FFFFFF` containers resting over neutral creams, supported by soft diffused warm shading: `0 4px 16px -2px rgba(59, 36, 24, 0.06)`.
- **Surface Elevation 2 (Hover & Active Modals):** Accentuated hover states for dish selections, menu tabs, and amenity features: `0 10px 24px -4px rgba(59, 36, 24, 0.10)`.
- **Floating Overlays (WhatsApp Float, Sticky Bottom Bar):** Crisp pop over viewport content with dynamic perimeter depth: `0 14px 32px -6px rgba(45, 49, 57, 0.16)`.
- **Borders & Dividers:** Subtle culinary borders using `rgba(59, 36, 24, 0.08)` to softly compartmentalize ingredients and dietary tags without visual clutter.

## Shapes

The shape system adopts Level `2` (Rounded). This geometric language echoes smooth ceramic boba cups, ramen bowls, and comfortable interior seating booths:

- **Standard Elements (Buttons, Inputs, Amenity Badges):** `0.5rem` (8px).
- **Cards & Surface Containers:** `1rem` (16px) for approachable culinary preview surfaces.
- **Large Panels & Hero Sections:** `1.5rem` (24px) for featured combo banners and reservation sheets.
- **Pill Exceptions:** Badges, price pills, dietary chips, and sticky WhatsApp floating triggers maintain fully rounded pill profiles (`9999px`) for quick tactile thumb targeting.

## Components

### Buttons
- **Primary Order / CTA:** `#D93829` (Broth Vermilion) background, pure white text, semi-bold weight. Active press state shifts to `#B72719`.
- **WhatsApp Action:** `#4E7758` background with `#FFFFFF` label and icon; dedicated hover state subtly lightens to `#5B8A66`.
- **Secondary Cafe Action:** `#FFF6EA` background with `#3B2418` label and a soft `#E8B974` border.

### Chips & Price Badges
- **Price Tags (Student Friendly):** Pill-shaped containers in `#FFF6EA` with `#3B2418` bold typography and a `#D49B55` accent ring.
- **Amenity Badges (Colokan, Wi-Fi Cepat, Playground):** Compact rounded rectangles (`0.5rem`) featuring muted Matcha Sage tint (`#EBF3ED`) with `#4E7758` iconography and text.

### Tabbed Menu Showcase
- **Category Tabs (Kopi & Minuman, Ramen, Snack & Dessert):** Segmented pill bar. Active tab transitions into `#3B2418` with white text; inactive tabs use clean `#F4EFE6` with `#646E7A` text. Includes swift horizontal scroll snapping for mobile screens.

### Cards
- **Menu Item Card:** 16px corner radius, crisp top photographic showcase with aspect ratio `4:3`, subtle price badge overlay, and warm white base. Contains dietary notes, spice levels (1-5 chili rating), and rapid "Pesan" micro-button.
- **Reservation Card:** Elevated surface container with subtle double border, structured time-slot pickers, and room-type toggles (Smoking/Indoor AC/WFC Corner).

### Input Fields & Controls
- **Form Inputs:** Cream-toned background (`#FAF7F2`), `#3B2418` text, and `rgba(59, 36, 24, 0.15)` rest borders. Active focus expands to a solid 2px outline in `#D49B55` without harsh blue rings.
- **Radio Buttons & Checkboxes:** Custom rounded selectors filled with `#3B2418` on check state.

### Sticky WhatsApp Float
- Fixed bottom-right action button (`56px x 56px`), `#4E7758` fill with prominent chat iconography and a glowing ping indicator, paired with quick desktop tooltip preview "Chat & Reservasi".