# PoolHaus Homepage Visual Refresh Design

## Goal

Give PoolHaus a more finished Coastal Atelier presence by replacing the flat homepage Hero with selected visual option 2, adding one complementary non-product brand image, and making the payment marks feel intentional in both the footer and checkout.

## Approved Direction

Use generated option 2: a late-afternoon coastal spa courtyard. It has cream plaster, limestone, a restrained terracotta vessel, botanical shadows, and teal water. The left half is intentionally dark and quiet so the existing white Hero copy remains readable; the visual detail is concentrated on the right.

## Scope

- Save the approved 16:9 image as a local, raster Hero asset under `public/images/` and render it with Next.js `Image` using `fill`, `sizes`, `preload`, and `object-cover`.
- Keep Hero copy, calls to action, route behavior, motion timings, and the cream wave unchanged. Add a readable dark overlay that keeps the text safe over the left side while allowing the scene to remain visible on the right.
- Generate one related vertical, non-product editorial pool/spa scene for the `BrandStory` visual panel. It must use the same palette and contain no product, tool, person, text, logo, or watermark. Replace the current CSS-only `PH` panel with this raster image.
- Retain the existing real payment-brand SVGs. Improve only their shared presentation: consistent card dimensions, a subtle border/shadow, sensible responsive wrapping, and dark-surface contrast. No payment label is added outside its accessible `aria-label`; no new logo approximation is created.

## Explicit Non-Goals

- Do not generate, replace, or modify any product imagery.
- Do not add social links, ratings, reviews, founder claims, or other marketing claims.
- Do not change prices, policies, checkout behavior, or site copy.
- Do not change the existing payment methods or introduce text-only payment marks.

## Components and Data Flow

`Hero.tsx` reads a static local Hero asset from `public/images/`; Next.js handles responsive presentation while the existing component owns text and motion. `BrandStory.tsx` reads a separate static local image in the same way. `PaymentIcons.tsx` remains the sole owner of payment SVG markup and its consumers (`Footer.tsx` and `CheckoutView.tsx`) inherit the new presentation without duplicated styling.

## Responsive and Accessibility Requirements

- The Hero image uses `object-position` to preserve the right-side spa scene at desktop and mobile crop sizes, while the existing content remains legible.
- Decorative Hero photography has empty alt text; the BrandStory photograph receives concise descriptive alt text.
- Payment marks retain accessible names and wrap cleanly on narrow footer and checkout layouts.
- Generated images are high-resolution raster files, contain no text/watermark, and are used only in non-product promotional slots.

## Acceptance Checks

- Desktop and mobile Hero show option 2 without layout shift, illegible copy, or awkward cropping.
- BrandStory uses a cohesive, high-quality non-product image rather than a CSS placeholder.
- Footer and checkout payment marks are visually consistent and legible on their respective background colors.
- `npx next build` succeeds and a browser inspection shows no broken image request, overflow, or console error.
