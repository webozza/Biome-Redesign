import { annotateContent, pages } from "./scripts/content-catalog.mjs";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vite";
import { createSiteFooterHtml } from "./src/components/site-footer.js";
import { createSiteHeaderHtml } from "./src/components/site-header.js";

const HEADER_MARKER_PATTERN = /<!--\s*site-header:([a-zA-Z0-9_-]+)\s*-->/g;
const FOOTER_MARKER_PATTERN = /<!--\s*site-footer:([a-zA-Z0-9_-]+)\s*-->/g;
const HEADER_BOOTSTRAP_HTML = `    <style data-site-header-bootstrap>
      @media (max-width: 67.5rem) {
        .js .site-navigation {
          visibility: hidden;
          opacity: 0;
          transform: translateX(-100%);
          pointer-events: none;
        }
      }
    </style>
    <script>
      document.documentElement.classList.add("js");
    </script>`;
const HEADER_ENTRY_ACTIVE_PAGES = new Map([
  [resolve(import.meta.dirname, "terms-and-conditions/index.html"), "terms"],
  [resolve(import.meta.dirname, "privacy-policy/index.html"), "privacy"],
  [resolve(import.meta.dirname, "safety-standards/index.html"), "safety"],
  [
    resolve(import.meta.dirname, "account-deletion/index.html"),
    "account-deletion",
  ],
]);
const FOOTER_ENTRY_ACTIVE_PAGES = new Map([
  [resolve(import.meta.dirname, "terms-and-conditions/index.html"), "terms"],
  [resolve(import.meta.dirname, "privacy-policy/index.html"), "privacy"],
  [resolve(import.meta.dirname, "safety-standards/index.html"), "safety"],
  [
    resolve(import.meta.dirname, "account-deletion/index.html"),
    "account-deletion",
  ],
]);

const siteHeaderHtmlPlugin = () => ({
  name: "site-header-html",
  transformIndexHtml: {
    order: "pre",
    handler(html, context) {
      // The redesigned homepage owns its navigation. Policy pages use shared templates.
      if (resolve(context.filename) === resolve(import.meta.dirname, "index.html")) {
        return html;
      }
      const markers = [...html.matchAll(HEADER_MARKER_PATTERN)];
      const footerMarkers = [...html.matchAll(FOOTER_MARKER_PATTERN)];
      const pageName = context.filename ?? context.path;

      if (markers.length === 0) {
        throw new Error(`Missing required site header marker in ${pageName}.`);
      }

      if (markers.length > 1) {
        throw new Error(
          `Expected exactly one site header marker in ${pageName}, found ${markers.length}.`,
        );
      }

      const [marker, activePage] = markers[0];

      if (
        activePage !== "home" &&
        activePage !== "terms" &&
        activePage !== "privacy" &&
        activePage !== "safety" &&
        activePage !== "account-deletion"
      ) {
        throw new Error(
          `Unknown site header marker "${activePage}" in ${pageName}.`,
        );
      }

      const expectedActivePage = HEADER_ENTRY_ACTIVE_PAGES.get(
        resolve(context.filename),
      );

      if (!expectedActivePage) {
        throw new Error(
          `No site header marker is registered for HTML entry ${pageName}.`,
        );
      }

      if (activePage !== expectedActivePage) {
        throw new Error(
          `Expected site header marker "${expectedActivePage}" in ${pageName}, received "${activePage}".`,
        );
      }

      let transformedHtml = html.replace(
        marker,
        createSiteHeaderHtml({ activePage }),
      );
      transformedHtml = transformedHtml.replace(
        "</head>",
        `${HEADER_BOOTSTRAP_HTML}
  </head>`,
      );
      const expectedFooterActivePage = FOOTER_ENTRY_ACTIVE_PAGES.get(
        resolve(context.filename),
      );

      if (!expectedFooterActivePage) {
        if (footerMarkers.length > 0) {
          throw new Error(
            `Unexpected site footer marker in HTML entry ${pageName}.`,
          );
        }

        return transformedHtml;
      }

      if (footerMarkers.length === 0) {
        throw new Error(`Missing required site footer marker in ${pageName}.`);
      }

      if (footerMarkers.length > 1) {
        throw new Error(
          `Expected exactly one site footer marker in ${pageName}, found ${footerMarkers.length}.`,
        );
      }

      const [footerMarker, footerActivePage] = footerMarkers[0];

      if (footerActivePage !== expectedFooterActivePage) {
        throw new Error(
          `Expected site footer marker "${expectedFooterActivePage}" in ${pageName}, received "${footerActivePage}".`,
        );
      }

      transformedHtml = transformedHtml.replace(
        footerMarker,
        createSiteFooterHtml({ activePage: footerActivePage }),
      );

      return transformedHtml;
    },
  },
});

export default defineConfig({
  plugins: [
    siteHeaderHtmlPlugin(),
    {
      name: "homepage-runtime-assets",
      apply: "build",
      generateBundle() {
        // Classic deferred scripts share browser globals. The tab images are selected at runtime.
        const files = [
          "concept.js", "motion-direction.js", "visual-scenes.js", "aura.js",
          "vendor/gsap.min.js", "vendor/ScrollTrigger.min.js",
          "concept-assets/profile.png", "concept-assets/story.png", "concept-assets/post.png",
        ];
        for (const fileName of files) {
          this.emitFile({
            type: "asset",
            fileName,
            source: readFileSync(resolve(import.meta.dirname, fileName)),
          });
        }
      },
    },
    {
      name: "website-content-bindings",
      transformIndexHtml: {
        order: "pre",
        handler(html, context) {
          const page = pages.find(
            (page) =>
              resolve(import.meta.dirname, page.file) ===
              resolve(context.filename),
          );
          return page ? annotateContent(html, page.id).html : html;
        },
      },
    },
  ],
  build: {
    rolldownOptions: {
      input: {
        main: resolve(import.meta.dirname, "index.html"),
        terms: resolve(import.meta.dirname, "terms-and-conditions/index.html"),
        privacy: resolve(import.meta.dirname, "privacy-policy/index.html"),
        safety: resolve(import.meta.dirname, "safety-standards/index.html"),
        accountDeletion: resolve(
          import.meta.dirname,
          "account-deletion/index.html",
        ),
      },
    },
  },
});
