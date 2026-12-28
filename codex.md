# Biome Aura website continuity

## 2026-10-25 Safari/content regression work

Repository: `/Users/webozza/Node/BIO-ME-WEBSITE` (main).
Paired editor: `/Users/webozza/Node/biome-dashboard` (main).
Public site: https://www.biome-aura.com
Editor: https://app.biome-aura.com/dashboard/website

Compared pre-editor commit `ef149eb`, editor integration `27812f5`, transparent
cutouts `2465aa2`, and previous WebKit fix `cf0e5ea`. Previous task context was
recovered from the October 12 and October 15 sessions. On October 25 the public
API had 15 custom values: 14 cutout image slots and the Kota Kinabalu address.
No published/draft content was changed by this task.

Confirmed/fixed:
- The hero figure kept the browser's 40px inline margins, displacing the phone.
- Landscape Mission has TWO grid rows; the animation lock required THREE and
  refused to progress to Profile. Accept the orientation's actual row count.
- Allowed six-character headings (e.g. six Ws) overflowed a 320px viewport.
  Measure editable display headings and reduce font size only when needed;
  repeat after font, content and viewport changes.
- Mobile viewport-only resize filtering skipped CMS preview/content geometry
  updates. Use a separate content event; invalidate cached image readiness.
- Failed replacement images restore the built-in source; failed readiness checks
  can retry rather than permanently failing a later transition.
- Short touch layouts crushed Contact's message field into its button. Preserve
  minimum form height and scroll the contact content internally; gesture routing
  yields to that scroller before navigating between scenes.
- Editor now shows actual pixel dimensions, original crop reference, checkerboard
  transparency, >10% ratio warnings and slot-specific composition guidance.
  Character limits and server enforcement remain. Backgrounds are NOT removed.

Catalog version stays `ed29d928672336379b6a`; guidance/size metadata does not change
bindings. Both generated catalogs must match. Do not reset client images or copy.

Validation: website lint/build and both content-binding tests; dashboard targeted
lint, TypeScript, production build, and 38 content/MFA tests. Browser checks use
WebKit emulation (portrait 320/390/430/768, landscape 844, desktop 1440), original
and published content, wide headings, failed-image recovery, editor dimensions/
ratio warnings and character counter (mocked auth; no live save/publish).
A physical iPhone/Safari toolbar/keyboard test remains a separate real-device check.
The dashboard build retains an existing dynamic ffmpeg tracing warning.

Evidence: `output/playwright/` (ignored); copied final evidence and preserved older
untracked image-generation originals under
`/Users/webozza/Documents/Projects/Client/Biome Aura/website/2026-10-25/`.

Deployment status: LIVE on 2026-10-25. Website code `8816834` includes the initial
fixes plus the mobile touch/hero follow-up. Dashboard code `d05e37b` is live with
build ID `iKfslUB3eflKU7cLk7JIQ`. Website root is
`/var/www/biome-website/dist`; dashboard is `/var/www/biome-dashboard`, PM2 `biome`
(root-owned). SSH `biome` requires MFA as `biome-admin`, then passwordless sudo.
Both production checkouts were clean before deployment. Website dist was built
locally, uploaded to a staging directory and matched by SHA-256. Dashboard built
separately on the VPS with a 4 GB heap, preserving the running app until swap.
Turbopack rejects external node_modules symlinks, so the staging build used actual
private dependency copies. Old hashed assets are retained for already-open tabs.

Rollback copies and build logs: `/var/backups/biome/20261025-safari/`:
- `website-dist`: before all October 25 changes.
- `website-dist-before-touch-followup`: first October 25 deployment.
- `dashboard-next`: previous dashboard build.
- `dashboard-build.log` and `dashboard-build-status` (0).

All five public routes returned 200; anonymous website admin GET remains 401.
Live editor chunk `/_next/static/chunks/2kl135q2tbi7s.js` contains the crop references
and proportion warnings. Published API JSON was compared before/after deployment:
all 15 overrides and the binding version are unchanged. No draft or publication
was written by this task. Cloudflare transforms HTML (e.g. email protection), so
live HTML hashes differ from origin; verify the hashed asset names instead.

Final regression results: portrait 320×568 and landscape 844×390 both reach all
nine states from Mission through Contact, with no overlapping message/button;
scrolling the contact pane exposes the button inside the viewport, and Back to top
returns to Hero. Rotating from portrait Profile to landscape preserves Profile and
still reaches Contact. Desktop 1440×900 reaches all scenes. Production build smoke:
six Ws fit inside 320px (right edge 304px), reduced motion has no horizontal overflow
and retains all six sections. Public image request failure restores all originals.

## Follow-up: iPhone reverse scrolling and larger mobile hero

The user's second screenshot showed the browser's pull-to-refresh spinner above
the page. Compact animated layouts now lock document overflow and disable vertical
overscroll; FAQ/Contact scroll within their own panes. Reduced motion and legal
pages retain normal document scrolling. This avoids having both document scrolling
and scene transitions respond to the same mobile gesture.

The mobile hero phone is roughly 20–30% larger at tested phone sizes; mobile header,
heading and phone spacing were adjusted. Short portrait (320×480) and small
landscape (568×320) have separate spacing to avoid logo/title/caption overlaps.
Original/fallback imagery fills more of its canvas than the client cutout, so it
uses a slightly smaller mobile fit via `data-cms-original`. Desktop hero rendering
at 1440×900 was pixel-identical to the prior deployment.

A real Chromium touch-input regression reproduced another jump: a swipe finishing
a long FAQ answer advanced into video before the finger lifted. Gesture ownership
now stays with the FAQ/Contact scroller until release. A fresh swipe at the boundary
changes scenes. Verified both FAQ forward and Contact reverse boundaries.

Verification includes Chromium CDP native touch input and WebKit DOM-synthesized
touch events through every forward/reverse scene at 390×664 and 844×390, returning
to Hero with scrollY and hero top both zero; no page errors. Also checked rapid
opposite inputs, portrait Profile -> landscape -> reverse to Hero, menu/legal
navigation, reduced motion, max-length headings and original-image fallback.
WebKit browser emulation does not reproduce iOS browser chrome/UIScrollView or its
native pull-to-refresh UI. A physical iPhone (including the reported incognito
browser) remains the final check of that OS behaviour; do not claim 100% bug-free.
Follow-up evidence is saved alongside the initial audit in the client workspace.

Final live follow-up check: `https://biome-aura.com/` served the new build; native
Chromium touch input reached Contact, reversed through all nine steps to Hero,
and three additional downward swipes kept scrollY=0 and hero top=0. Landscape
forward/reverse also returned to zero with no page errors. WebKit on the www host
confirmed the new `main-WUkNTK7i.js`, compact scroll lock and 320×480 layout.
Live published content was compared again after this follow-up and is unchanged.

## Session handoff and discovery

The website and dashboard entries in the Webozza project index now link to this
handoff, their own context files, and the client evidence folder. Both records are
manually registered so index regeneration preserves these links. Search for
Biome Aura, BIO-ME-WEBSITE or biome-dashboard. Deployment and verification are
complete; only physical iPhone browser behaviour remains unverified. The test
browser sessions were closed at the user's request after verification.

## 2026-10-25 mobile legal-page follow-up

User reported the Terms contents strip floating over text and cutting off labels.
All four legal pages now use a normal-flow, full-width wrapping contents list on
compact layouts (up to 1080px); mobile sticky positioning is removed. Section
anchor offsets account for the header alone. Desktop sticky sidebars are unchanged.
WebKit reviewed all five public pages at 320×568, 390×844, 430×932, 844×390 and
1440×900: no horizontal page overflow, no clipped contents links, no page errors;
all legal final-section links navigated correctly and mobile contents scrolled away.
Lint/build pass. Homepage/shared assets retain their prior hashes. Evidence:
`output/playwright/legal-review-results.txt` and legal screenshots, copied into the
client workspace. Rollback dist: `/var/backups/biome/20261025-safari/website-dist-before-legal-followup`.

Deployed website runtime `b3ef151`; live Chromium checks returned 200 for all five
pages, mobile menus opened, all four new legal CSS hashes loaded, and section
links stayed below the header. WebKit homepage touch roundtrip was rerun at
390×664 and 844×390: both returned scrollY=0/hero top=0 with no page errors.
