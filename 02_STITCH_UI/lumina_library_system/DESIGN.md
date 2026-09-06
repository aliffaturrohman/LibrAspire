---
name: LibrAspire
colors:
  surface: '#F8FAFC'
  surface-dim: '#cbdbf5'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d3e4fe'
  on-surface: '#0b1c30'
  on-surface-variant: '#434655'
  inverse-surface: '#213145'
  inverse-on-surface: '#eaf1ff'
  outline: '#737686'
  outline-variant: '#c3c6d7'
  surface-tint: '#0053db'
  primary: '#004ac6'
  on-primary: '#ffffff'
  primary-container: '#2563eb'
  on-primary-container: '#eeefff'
  inverse-primary: '#b4c5ff'
  secondary: '#0060ac'
  on-secondary: '#ffffff'
  secondary-container: '#64a8fe'
  on-secondary-container: '#003c70'
  tertiary: '#525657'
  on-tertiary: '#ffffff'
  tertiary-container: '#6b6e70'
  on-tertiary-container: '#eff1f3'
  error: '#EF4444'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dbe1ff'
  primary-fixed-dim: '#b4c5ff'
  on-primary-fixed: '#00174b'
  on-primary-fixed-variant: '#003ea8'
  secondary-fixed: '#d4e3ff'
  secondary-fixed-dim: '#a4c9ff'
  on-secondary-fixed: '#001c39'
  on-secondary-fixed-variant: '#004883'
  tertiary-fixed: '#e0e3e5'
  tertiary-fixed-dim: '#c4c7c9'
  on-tertiary-fixed: '#191c1e'
  on-tertiary-fixed-variant: '#444749'
  background: '#FFFFFF'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
  border: '#E5E7EB'
  success: '#22C55E'
  warning: '#F59E0B'
  text-primary: '#1E293B'
  text-secondary: '#475569'
typography:
  headline-xl:
    fontFamily: Poppins
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Poppins
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Poppins
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-sm:
    fontFamily: Poppins
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 14px
  code:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  headline-lg-mobile:
    fontFamily: Poppins
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base-unit: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 32px
  max-width-content: 1280px
---

## Brand & Style

The design system for this Library Management System (LMS) is built on a foundation of **Corporate Modernism** blended with **Minimalist** efficiency. It targets two distinct user archetypes: the **Member**, who seeks an intuitive, frictionless gateway to knowledge, and the **Librarian**, who requires a high-density, reliable workspace for operational precision.

The UI evokes a sense of **trust, clarity, and intellectual calm**. By utilizing a "Pure White" canvas with "Modern Blue" accents, the system prioritizes readability and cognitive ease. The aesthetic is defined by:
- **High Information Density:** Rationalized layouts that present complex data without clutter.
- **Visual Silence:** Generous whitespace and a restricted color palette to reduce administrative fatigue.
- **Functional Sophistication:** Soft elevations and refined typography that signal a modern, digital-first institution.
- **Role-Based Nuance:** While the core remains white and blue, the Member view leans into welcoming, content-focused cards, while the Admin view shifts toward structured data grids and actionable performance metrics.

## Colors

The palette is anchored by **Modern Blue (#2563EB)**, representing professional reliability and the digital nature of the system. **Secondary Blue (#60A5FA)** is used for interactive states and lighter UI accents to prevent visual heaviness.

### Functional Usage
- **Primary:** Action-oriented elements like primary buttons, active navigation states, and key brand moments.
- **Tertiary/Surface:** Used for large background areas and container backgrounds to subtly separate content from the pure white page background.
- **Semantic Colors:** Success, Warning, and Error colors are used strictly for status indicators (book availability, overdue alerts, and system errors) to maintain their communicative power.
- **Neutral Grays:** A specialized scale of Slate grays is used for typography and borders to ensure high contrast and WCAG 2.1 AA compliance.

## Typography

This system employs a dual-font strategy to balance character with utility. 

**Poppins** is reserved for headlines and prominent titles. Its geometric construction provides a clean, modern editorial feel that makes the library catalog feel contemporary and curated.

**Inter** is the workhorse for all body text, UI labels, and data tables. It is chosen for its exceptional legibility at small sizes and its neutral, systematic appearance, which is critical for the data-heavy Admin interfaces.

**JetBrains Mono** is utilized specifically for system identifiers like ISBNs, Book IDs, and Audit Log timestamps to provide clear visual distinction for alphanumeric strings.

## Layout & Spacing

The system follows a **Fixed-Fluid Hybrid Grid**.
- **Admin Dashboard:** Uses a fluid layout with a fixed-width left sidebar (260px). Content expands to fill the viewport to accommodate high-density data tables.
- **Member Catalog:** Uses a centered fixed-width container (max 1280px) to maintain focus and prevent excessively long line lengths during book browsing.

**Spacing Rhythm:**
A strict 4px/8px incremental scale ensures vertical rhythm. 
- **16px (md)** is the standard padding for inputs and small cards.
- **24px (lg)** is the standard gutter between grid items.
- **Mobile Reflow:** On screens <768px, margins compress to 16px and multi-column grids (like the book catalog) collapse into a single-column or 2-column simplified view.

## Elevation & Depth

To maintain a "Clean & Modern" aesthetic, depth is created primarily through **Tonal Layers** and **Subtle Shadows** rather than heavy gradients.

- **Level 0 (Background):** Pure White (#FFFFFF).
- **Level 1 (Surface):** Light Gray (#F8FAFC) used for secondary containers, sidebar backgrounds, and table headers.
- **Level 2 (Raised):** Cards and Modals use a specific "Soft Shadow": `0 8px 20px rgba(0,0,0,.08)`. This creates a sense of floating without adding visual noise.
- **Interactive State:** Buttons and clickable cards should slightly increase shadow density or shift the Y-axis on hover to provide tactile feedback.
- **Outlines:** Low-contrast borders (#E5E7EB) are used on inputs and table rows to define boundaries on the Level 0 background without relying on shadows.

## Shapes

The shape language is "Rounded" but disciplined, creating a friendly yet professional environment.

- **Standard (8px):** Used for input fields and small UI elements. This keeps the interface feeling crisp.
- **Buttons (10px):** A slightly higher radius gives buttons a "clickable" and distinct look from input fields.
- **Cards (12px):** Larger containers use a 12px radius to soften the layout and create a modern "app-like" feel.
- **Modals (16px):** The largest radius is reserved for top-level dialogs to emphasize their presence as primary focus areas.

## Components

### Buttons
- **Primary:** Filled #2563EB with White text. 10px radius. 
- **Secondary:** Outlined with #2563EB or filled with #F8FAFC.
- **Status Buttons:** Used in Librarian view for "Approve" (Success) or "Reject" (Error).

### Input Fields
- 8px radius with #E5E7EB border.
- On focus: Border shifts to #2563EB with a 2px soft outer glow.
- Labels are always positioned above the field in `label-md` (Inter SemiBold).

### Cards
- White background, 12px radius, and "Soft Shadow."
- Member Catalog cards feature a high-aspect-ratio book cover image at the top with condensed details below.

### Chips & Badges
- Used for "Available", "Borrowed", or "Overdue" statuses.
- Use a soft background (10% opacity of the semantic color) with high-contrast text. Example: "Available" uses a light green background with #22C55E text.

### Data Tables (Librarian Specific)
- Flat style with no shadows.
- Zebra striping using #F8FAFC on even rows.
- Sticky headers for long book lists.

### Progress & Notifications
- Use linear progress bars for "Days remaining" in a loan.
- Toast notifications appear in the top-right, following the semantic color system for success/error alerts.