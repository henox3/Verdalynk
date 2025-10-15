# Verdalynk Design Guidelines
## B2B Renewable Energy Marketplace Platform

### Design Approach: Hybrid Reference + System
**Primary Inspiration**: Shopify (marketplace trust) + Linear (clean B2B interface) + sustainable/eco-tech aesthetics
**Supporting System**: Material Design principles for data-heavy dashboards

**Core Design Principles**:
- Trust & professionalism through clean, spacious layouts
- Eco-conscious visual language (natural, sustainable feel)
- Clear information hierarchy for B2B decision-making
- Seamless transitions between marketplace and dashboard experiences

---

## Color Palette

### Light Mode
- **Primary Green**: 145 65% 42% (renewable energy, growth, sustainability)
- **Secondary Blue**: 200 85% 45% (trust, technology, innovation)
- **Neutral Background**: 0 0% 98%
- **Surface**: 0 0% 100%
- **Text Primary**: 220 15% 20%
- **Text Secondary**: 220 10% 45%
- **Border**: 220 15% 88%

### Dark Mode
- **Primary Green**: 145 55% 55% (adjusted for visibility)
- **Secondary Blue**: 200 75% 60%
- **Background**: 220 18% 12%
- **Surface**: 220 15% 16%
- **Text Primary**: 0 0% 95%
- **Text Secondary**: 220 10% 65%
- **Border**: 220 15% 25%

### Accent Colors (Use Sparingly)
- **Success**: 142 76% 36% (approvals, active products)
- **Warning**: 38 92% 50% (pending validations)
- **Accent Teal**: 175 60% 50% (CTAs, highlights - complements primary green)

---

## Typography

### Font Families
- **Primary**: 'Inter' (body, UI elements) - Google Fonts
- **Display**: 'Sora' (headings, hero text) - Google Fonts

### Font Hierarchy
- **Hero Display**: 3xl-5xl, font-bold, tracking-tight (Sora)
- **Section Headings**: 2xl-3xl, font-semibold (Sora)
- **Card Titles**: lg-xl, font-semibold (Inter)
- **Body Text**: base, font-normal, leading-relaxed (Inter)
- **Captions/Meta**: sm, font-medium, text-secondary (Inter)
- **Dashboard Metrics**: 2xl-4xl, font-bold, tabular-nums (Inter)

---

## Layout System

### Spacing Primitives
**Core Units**: 2, 4, 6, 8, 12, 16, 20, 24
- Cards/Components: p-6 or p-8
- Section Padding: py-16 md:py-20 lg:py-24
- Element Gaps: gap-4 to gap-8
- Containers: max-w-7xl with px-4 md:px-6

### Grid Patterns
- **Product Cards**: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4
- **Service Cards**: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- **Dashboard Widgets**: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- **Featured Sections**: Two-column splits (60/40 ratio)

---

## Component Library

### Navigation
- **Main Header**: Sticky, backdrop-blur-md, border-b, two-tier (logo + main nav | categories)
- **Category Pills**: Rounded-full, hover:bg-primary/10, active with bg-primary text-white
- **User Menu**: Dropdown with avatar, role badge, clear hierarchy

### Cards & Product Display
- **Product Cards**: Rounded-xl, border, shadow-sm on hover, image-first with overlay gradient for text
- **Service Provider Cards**: Horizontal layout on desktop, logo-left + content-right, expertise tags
- **Feature Highlights**: Icon-left or icon-top, generous spacing, subtle background tint

### Forms & Inputs
- **Input Fields**: Rounded-lg, border-2, focus:border-primary, dark mode compatible
- **Search Bars**: Prominent, rounded-full for marketplace, with filter dropdown
- **Dropdowns/Selects**: Custom styled, checkboxes for multi-select filters
- **CTAs**: Primary (bg-primary, text-white), Secondary (border-2 border-primary, text-primary)

### Dashboard Elements
- **Stat Cards**: Large numbers (3xl-4xl), label below, icon accent, subtle gradient background
- **Charts**: Use Chart.js with primary/secondary color scheme
- **Data Tables**: Striped rows, sticky headers, hover states, action dropdowns
- **Status Badges**: Rounded-full, sm text, colored backgrounds (success/warning/info)

### Overlays & Modals
- **Modals**: Max-w-2xl, rounded-2xl, shadow-2xl, backdrop-blur
- **Toasts**: Top-right, slide-in animation, auto-dismiss
- **Filters Panel**: Slide-out from left on mobile, sidebar on desktop

---

## Page-Specific Design

### Home/Landing Page
**Hero Section**: 
- Full-width with diagonal split: Left (headline + CTAs), Right (hero image of solar panels/renewable energy installation)
- Headline: "Connect. Trade. Power a Sustainable Future" (or similar)
- Dual CTAs: "Explore Products" (primary) + "Find Services" (secondary outline with blur)
- Height: min-h-[80vh], natural content flow

**Sections**:
1. **Categories Grid**: 4-column icon cards (Solar, Wind, Hydro, Biomass) with hover lift effect
2. **Featured Products**: Horizontal scroll carousel, 4 cards visible, overflow-x-auto
3. **How It Works**: 3-step process, icon-number-title-description, connected with dotted line
4. **Stats Banner**: Dark background, 4 metrics (suppliers, products, services, clients served)
5. **Testimonials**: 2-column cards with user photo, quote, company logo
6. **Partners**: Logo grid (grayscale, color on hover)
7. **CTA Section**: Full-width, background gradient, "Join Verdalynk Today" with role selection buttons

### Marketplace Pages
- **Filter Sidebar**: Sticky on desktop (w-64), collapsible on mobile
- **Results Grid**: Responsive cards with image, title, price, supplier, quick view
- **Quick Actions**: Floating "Compare" and "Favorites" buttons (bottom-right)

### Dashboards
**Three Variants** (Supplier, Service Provider, Client):
- **Top Bar**: Welcome message, quick stats summary, date range selector
- **Widget Grid**: Analytics cards with mini charts, recent activity feed
- **Management Tables**: Products/Services/Orders with inline actions
- **Role-Specific**: Color-coded (Supplier: green accent, Provider: blue accent, Client: teal accent)

### Authentication
- **Login/Signup**: Split screen, left (form), right (benefits/image)
- **Role Selection**: Three large cards with icons, descriptions, radio selection

---

## Images & Media

### Hero Images
- **Home Page**: Large hero image (right side) showing solar installation or renewable energy farm, natural lighting
- **About Page**: Team photo or renewable energy infrastructure montage

### Product Images
- **Marketplace**: High-quality product photos on white/neutral backgrounds
- **Placeholder**: Use subtle gradients with product category icons when images unavailable

### Icons
- **Library**: Heroicons (outline for navigation, solid for emphasis)
- **Custom**: Renewable energy specific (solar panel, wind turbine, etc.) - use simple line-based SVG from icon libraries

---

## Animations
**Minimal & Purposeful**:
- Card hover: subtle lift (translate-y-1) + shadow increase
- Page transitions: fade-in on route change
- Dashboard metrics: count-up animation on load (once only)
- **Avoid**: Parallax, scroll-triggered animations, complex interactions

---

## Accessibility & Dark Mode
- All form inputs maintain consistent dark mode styling
- Minimum contrast ratio 4.5:1 for text
- Focus states: 2px ring-offset with ring-primary
- Icon-only buttons include aria-labels
- Dark mode toggle prominently placed in user menu