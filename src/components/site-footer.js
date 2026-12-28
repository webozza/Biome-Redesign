import { SITE_NAVIGATION_ITEMS } from "./site-header.js";

const createFooterNavigationItemHtml = (item) => {
  const placeholderAttribute = item.placeholder ? " data-placeholder-link" : "";

  return `              <li>
                <a class="site-footer__link" href="${item.href}"${placeholderAttribute}
                  >${item.label}</a
                >
              </li>`;
};

export const createSiteFooterHtml = ({ activePage }) => {
  const activeItems = SITE_NAVIGATION_ITEMS.filter(
    (item) => item.key === activePage && !item.placeholder,
  );

  if (activeItems.length !== 1) {
    throw new Error(
      `Expected exactly one active footer page for "${activePage}", found ${activeItems.length}.`,
    );
  }

  const footerNavigationItems = SITE_NAVIGATION_ITEMS.filter(
    (item) => item.key !== "home" && item.key !== activePage,
  );
  const footerNavigationItemsHtml = footerNavigationItems
    .map(createFooterNavigationItemHtml)
    .join("\n");

  return `<footer class="site-footer">
      <div class="container site-footer__inner">
        <p class="site-footer__copyright">
          © 2026 BIOME AURA - ALL RIGHTS RESERVED
        </p>

        <nav class="site-footer__navigation" aria-label="Footer navigation">
          <ul class="site-footer__navigation-list">
${footerNavigationItemsHtml}
          </ul>
        </nav>
      </div>
    </footer>`;
};
