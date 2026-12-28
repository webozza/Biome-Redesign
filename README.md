# Biome Aura Website

A minimal, production-ready website foundation built with Vite, vanilla HTML,
CSS, and JavaScript. ESLint and Prettier provide code-quality and formatting
checks.

## Commands

```sh
npm install
npm run dev
npm run lint
npm run lint:fix
npm run format
npm run format:check
npm run preview
```

## Website content editing

The client dashboard at `https://app.biome-aura.com/dashboard/website` edits the existing website copy, legal pages, images, image descriptions, links, page metadata and promotional video. Layout and animation changes remain code changes.

Run `npm run content:sync` to update the shared catalog in this repository and the sibling `../biome-dashboard` repository after markup changes. Run `npm run build` to generate `dist/` and stable image assets. Deploy both projects with matching catalogs. Set `VITE_DASHBOARD_ORIGIN` to override the production dashboard URL for local integration.

Verification: `npm run lint`, `npm run build`, and `node --test tests/content-bindings.test.mjs` (the contract test expects the sibling dashboard checkout). See the dashboard’s `docs/website-content.md` for publishing, uploads, deployment and rollback.

The complete original site remains available when the content API cannot be reached. Content changes apply in the browser; source HTML retains the build-time defaults.

## Motion preferences

The homepage respects `prefers-reduced-motion`, including Windows' animation
settings. Visitors requesting reduced motion can use **Enable animations** to
opt into the animated experience, then **Reduce animations** to switch back.
The choice lasts for the browser tab's session; if storage is unavailable it
still works for the current page. Without an explicit choice, changes to the
system preference take effect immediately. Switching modes returns to the hero.

When checking a report of plain scrolling, test the browser's reduced-motion
preference as well as its viewport and touch input. Surface-sized touch-enabled
desktop viewports do not disable animations on their own.

Aclonica 400 and Poppins 400 currently load from Google Fonts. Licensed local
`.woff2` files can replace the hosted fonts later for self-hosting.

## Mobile layout checks

Touch layouts use stable small-viewport units so Safari toolbar changes do not
rebuild the scene animations. Real layout changes (including rotation) still
recalculate geometry. FAQ answers can scroll inside the mobile scene before a
swipe advances to another scene. Image replacements retain the original canvas
ratio and use contain fitting. Check portrait, landscape, long FAQ answers,
contact input focus and reduced motion in WebKit as well as on a physical iPhone.

Catalog fields include editor guidance and per-field text limits, enforced by the
dashboard on save/publish. Guidance-only changes retain the binding version so
existing publications do not need migration. Keep both catalogs synchronized.

Display headings are measured after font/content changes so even wide letters at
an allowed character limit fit. Published image failures restore that slot's
original image. The editor shows original crop references, actual dimensions,
ratio warnings and slot-specific guidance; it does not remove backgrounds.

Landscape Mission uses two grid rows (portrait uses three); keep the animation
row lock consistent with both layouts. On short touch screens the Contact content
scrolls internally so its message field and button cannot overlap. Check both
forward and reverse swipes before deploying. See `codex.md` for the latest audit
and deployment handoff.
# Biome-Redesign
