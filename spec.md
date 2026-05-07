# Specification

## Summary
**Goal:** Build a PM International / FitLine-inspired marketing and product store website with a Motoko backend for product data.

**Planned changes:**
- Apply global visual theme: primary red (#E2001A), white backgrounds, dark charcoal/black text, clean sans-serif typography
- Build sticky top navigation header with logo, centered nav links (Home, Products, About, Contact), and right-side icons (search, account, cart with badge)
- Create a full-width hero banner section with bold headline, sub-headline, red "Shop Now" CTA button, and hero background image
- Add "Our Product Lines" section with 3–4 category cards (image, title, "View All" link) in a responsive horizontal grid with hover effects
- Add "Why Choose Us" benefits section with 3–4 icon-based feature highlights on a light grey background
- Build "Bestsellers" section on homepage showing 4 product cards fetched from the backend
- Add a full-width mid-page promotional banner with red/dark background, headline, sub-text, and white outlined CTA button
- Build a Products listing page with left-side filters (category, price range), top sort bar, and responsive product grid (3/2/1 columns); each card shows image, name, description, price, and red "Add to Cart" button
- Build a dark footer with logo/tagline, 3 navigation link columns, and social media icons (Facebook, Instagram, YouTube)
- Implement Motoko backend actor with product fields (id, name, category, description, price, imageFilename, isBestseller) and query functions: getAllProducts(), getProductsByCategory(), getBestsellers(); seed 8+ products across 3+ categories
- Serve all images from `/assets/generated/`

**User-visible outcome:** Users can browse a polished FitLine-style marketing website, explore product categories, filter and sort products, and view bestsellers — all backed by live Motoko-served product data.
