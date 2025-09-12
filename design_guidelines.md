# Design Guidelines: Google Merch Store Clone

## Design Approach: Reference-Based
**Primary Reference**: Google Merch Store (shop.merch.google)
**Justification**: E-commerce platform requiring visual appeal, product showcase capabilities, and familiar shopping patterns. Google's clean, accessible design language provides excellent foundation for conversion-focused retail experience.

## Core Design Elements

### A. Color Palette
**Light Mode:**
- Primary: 220 15% 8% (Google's signature dark charcoal)
- Background: 0 0% 98% (clean white background)
- Text: 220 10% 15% (readable dark gray)
- Borders: 220 10% 85% (subtle dividers)
- Interactive: 210 100% 50% (Google blue for links/buttons)

**Dark Mode:**
- Primary: 210 15% 92% (light text)
- Background: 220 15% 8% (dark background)
- Text: 0 0% 85% (readable light gray)
- Borders: 220 10% 20% (subtle dark borders)
- Interactive: 210 90% 65% (lighter blue for contrast)

### B. Typography
**Primary Font**: Inter or Roboto (Google Fonts)
**Secondary Font**: System fonts for performance
**Hierarchy:**
- H1: 2.5rem, font-weight 600 (product titles)
- H2: 2rem, font-weight 500 (section headers)
- H3: 1.5rem, font-weight 500 (category titles)
- Body: 1rem, font-weight 400 (descriptions)
- Small: 0.875rem, font-weight 400 (prices, metadata)

### C. Layout System
**Tailwind Spacing Units**: 2, 4, 8, 12, 16
- Micro spacing: p-2, m-2 (8px) - tight element spacing
- Standard spacing: p-4, m-4 (16px) - component padding
- Section spacing: p-8, m-8 (32px) - between major sections
- Large spacing: p-12, m-12 (48px) - page margins
- Extra large: p-16, m-16 (64px) - hero sections

### D. Component Library

**Navigation:**
- Clean header with logo, navigation links, search bar, cart icon
- Breadcrumb navigation on product pages
- Mobile hamburger menu with slide-out drawer

**Product Grid:**
- 4-column desktop, 2-column tablet, 1-column mobile
- Product cards with hover states showing quick actions
- Image aspect ratio: 4:3 for consistency
- Price display with currency formatting

**Filters & Sorting:**
- Left sidebar with collapsible filter categories
- Price range sliders, size checkboxes, category selection
- Sort dropdown with relevance, price, alphabetical options
- Mobile filters in modal overlay

**Forms:**
- Consistent form styling with subtle borders
- Focus states with blue outline (Google style)
- Error states with red messaging
- Success states with green confirmation

**Buttons:**
- Primary: Solid blue background, white text
- Secondary: White background, blue border and text
- Outline buttons on images: blurred background for readability

### E. Animations
**Minimal Implementation:**
- Subtle hover transitions (0.2s ease)
- Loading states with skeleton screens
- Smooth cart drawer slide animations
- Page transitions: simple fade effects only

## Images
**Product Images:**
- High-quality product photography with consistent white backgrounds
- Multiple angles per product (front, back, detail shots)
- Zoom functionality on product detail pages
- Lazy loading for performance

**Layout Images:**
- No large hero image required - focus on product showcase
- Small brand logos in header
- Category banners (optional, subtle)
- Product lifestyle images in individual product pages

**Image Specifications:**
- Product thumbnails: 300x225px (4:3 ratio)
- Detail images: 800x600px minimum
- Category images: 1200x300px for banners
- All images optimized for web delivery

## Key Design Principles
1. **Clarity First**: Clean layouts that don't distract from products
2. **Familiar Patterns**: Standard e-commerce conventions for easy navigation
3. **Mobile Responsive**: Touch-friendly interface with appropriate spacing
4. **Performance Focus**: Optimized images and minimal animation overhead
5. **Accessibility**: High contrast ratios, keyboard navigation, screen reader support

This design approach emphasizes product discoverability and conversion optimization while maintaining Google's clean, trustworthy aesthetic that users expect from a professional retail experience.