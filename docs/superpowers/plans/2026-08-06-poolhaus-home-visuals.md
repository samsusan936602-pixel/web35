# PoolHaus Homepage Visual Refresh Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add selected spa-courtyard photography to the PoolHaus Hero, replace the non-product BrandStory placeholder with matching editorial imagery, and improve payment-mark presentation everywhere it is used.

**Architecture:** Store two high-resolution local raster images in `public/images/`, rendered by the existing client components through `next/image`. Keep each page component responsible for composition and keep `PaymentIcons.tsx` the single reusable payment-brand surface so footer and checkout inherit the same refined style.

**Tech Stack:** Next.js 16.3 App Router, TypeScript, `next/image`, Tailwind CSS v4, Framer Motion, lucide-react.

---

## File Structure

- Create: `public/images/poolhaus-spa-courtyard-hero.png` — selected 16:9 Hero visual (option 2).
- Create: `public/images/poolhaus-spa-courtyard-story.png` — matching 4:5, non-product editorial image for BrandStory.
- Modify: `src/components/home/Hero.tsx` — add preloaded full-bleed Hero image and a single readability overlay without changing copy, links, or motion.
- Modify: `src/components/home/BrandStory.tsx` — replace the CSS/typographic placeholder panel with the local story image.
- Modify: `src/components/payment/PaymentIcons.tsx` — apply shared card treatment and responsive wrapping around the existing payment SVGs.
- Create: `design-qa.md` — record reference/prototype comparison, device states, fixes, and final status.

### Task 1: Prepare and inspect the two non-product raster assets

**Files:**
- Create: `public/images/poolhaus-spa-courtyard-hero.png`
- Create: `public/images/poolhaus-spa-courtyard-story.png`

- [x] **Step 1: Copy the selected generated option into the deployable public asset directory**

Run:

```powershell
New-Item -ItemType Directory -Force public\images
Copy-Item 'C:\Users\app\.codex\generated_images\019fd637-f337-7781-b1f0-46410b5dbae6\exec-fae887ab-ff89-464f-b8a7-a0788861fe95.png' 'public\images\poolhaus-spa-courtyard-hero.png'
```

Expected: the Hero asset exists locally under `public/images/` and remains a 16:9 raster image.

- [x] **Step 2: Generate the matching BrandStory image**

Use Image Gen with this exact brief:

```text
Create a production-ready 4:5 vertical editorial photograph for PoolHaus. A refined, empty coastal spa courtyard: a slim view of dark teal pool water, warm cream plaster, textured pale limestone, a restrained terracotta vessel, and botanical shadows. Match the chosen Hero's late-afternoon light and premium Coastal Atelier mood. No people, no products, no tools, no letters, no logos, no UI, and no watermark.
```

Expected: a high-resolution, text-free, non-product photo which can crop safely within a 4:5 card.

- [x] **Step 3: Copy and inspect the BrandStory image**

Run:

```powershell
Copy-Item '<Image Gen output path>' 'public\images\poolhaus-spa-courtyard-story.png'
Get-Item 'public\images\poolhaus-spa-courtyard-hero.png','public\images\poolhaus-spa-courtyard-story.png' | Select-Object Name,Length
```

Open both images side-by-side and confirm they contain no product, text, logo, or watermark and share the same cream/terracotta/teal light.

### Task 2: Integrate the Hero image with preserved conversion content

**Files:**
- Modify: `src/components/home/Hero.tsx`

- [x] **Step 1: Add the image import and full-bleed visual layers**

At the top of `Hero.tsx`, add:

```tsx
import Image from "next/image";
```

Directly inside the existing `<section>`, before the wave container, add:

```tsx
<Image
  src="/images/poolhaus-spa-courtyard-hero.png"
  alt=""
  fill
  preload
  sizes="100vw"
  className="object-cover object-[68%_center]"
/>
<div
  className="absolute inset-0"
  style={{ background: "linear-gradient(90deg, rgba(7,54,64,0.96) 0%, rgba(7,54,64,0.84) 42%, rgba(7,54,64,0.38) 67%, rgba(7,54,64,0.16) 100%)" }}
/>
```

Retain the container with `relative z-10`, all text, links, Framer Motion values, and the cream wave. Remove the old animated full-bleed gradient layer so it does not obscure the photograph.

- [x] **Step 2: Build to catch image/component errors**

Run: `npx next build`

Expected: build completes successfully with the Hero local image recognized and no TypeScript error.

### Task 3: Replace the BrandStory CSS placeholder with real editorial photography

**Files:**
- Modify: `src/components/home/BrandStory.tsx`

- [x] **Step 1: Add a local responsive image to the 4:5 panel**

Add this import:

```tsx
import Image from "next/image";
```

Replace the nested `PH`, `PoolHaus`, and radial-gradient elements inside the existing `aspect-[4/5]` wrapper with:

```tsx
<Image
  src="/images/poolhaus-spa-courtyard-story.png"
  alt="Sunlit coastal spa courtyard with water, limestone, and planting"
  fill
  sizes="(max-width: 768px) calc(100vw - 3rem), 50vw"
  className="object-cover"
/>
<div className="absolute inset-0 bg-gradient-to-t from-primary-dark/25 via-transparent to-transparent" />
```

Keep the existing aspect ratio, rounded corners, shadow, section text, CTA, and motion props unchanged.

- [x] **Step 2: Build to catch image/component errors**

Run: `npx next build`

Expected: build succeeds and both local image paths are bundled.

### Task 4: Make the existing payment SVGs visually consistent

**Files:**
- Modify: `src/components/payment/PaymentIcons.tsx`

- [x] **Step 1: Give the shared icon list a responsive layout**

Change the outer wrapper to:

```tsx
<div className={`flex flex-wrap items-center gap-1.5 ${className}`}>
```

Wrap every existing `svg` in the same semantic presentation element:

```tsx
<span className="flex h-8 w-12 items-center justify-center overflow-hidden rounded-md border border-white/20 bg-white/95 shadow-[0_2px_8px_rgba(0,0,0,0.12)]">
  <svg className="h-6 w-9" ... />
</span>
```

Preserve each existing `viewBox`, `aria-label`, and brand artwork. Do not add visible payment-method text or replace the SVG marks with another approximation.

- [x] **Step 2: Verify both consumers without component duplication**

Run:

```powershell
rg -n 'PaymentIcons' src
npx next build
```

Expected: only Footer and CheckoutView consume the shared component, and the build passes.

### Task 5: Run visual QA and record the outcome

**Files:**
- Create: `design-qa.md`

- [x] **Step 1: Start the existing project bound for local inspection**

Run: `npx next dev -H 0.0.0.0 -p 3200`

Expected: Next.js reports a ready development server on port 3200.

- [x] **Step 2: Inspect Hero and BrandStory at desktop and mobile widths**

Capture the homepage at 1440px and 390px wide. Check: the Hero copy remains fully legible; the Hero right-side spa scene remains recognizable; the wave is intact; BrandStory preserves its 4:5 crop without a blank or stretched image; no product imagery changed.

- [x] **Step 3: Inspect payment marks in both contextual surfaces**

Capture the footer and checkout review step. Check: cards are evenly sized, contrast works against dark footer and light checkout card, and a narrow viewport wraps the marks without horizontal overflow.

- [x] **Step 4: Create the final QA record**

Write `design-qa.md` using this structure:

```markdown
# PoolHaus Visual QA

## Reference

Selected option 2 — late-afternoon coastal spa courtyard.

## Checks

- [x] Desktop Hero image/copy contrast
- [x] Mobile Hero image/copy contrast
- [x] BrandStory crop and loading
- [x] Footer payment marks
- [x] Checkout payment marks
- [x] `npx next build`

## Final result

passed
```

Expected: the file exists, all required checks are recorded, and `Final result` is `passed` only after issues discovered in the captures are fixed.
