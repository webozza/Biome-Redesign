export const SITE_NAVIGATION_ITEMS = [
  {
    key: "home",
    label: "Home",
    href: "/",
  },
  {
    key: "terms",
    label: "Terms &amp; Conditions",
    href: "/terms-and-conditions/",
  },
  {
    key: "privacy",
    label: "Privacy Policy",
    href: "/privacy-policy/",
  },
  {
    key: "safety",
    label: "Safety Standards",
    href: "/safety-standards/",
  },
  {
    key: "account-deletion",
    label: "Account Deletion",
    href: "/account-deletion/",
  },
];

const createNavigationItemHtml = (item, activePage) => {
  const isCurrentPage = item.key === activePage && !item.placeholder;
  const currentPageAttribute = isCurrentPage ? ' aria-current="page"' : "";
  const placeholderAttribute = item.placeholder ? " data-placeholder-link" : "";

  return `            <li>
              <a class="site-navigation__link" href="${item.href}"${placeholderAttribute}${currentPageAttribute}
                >${item.label}</a
              >
            </li>`;
};

export const createSiteHeaderHtml = ({ activePage }) => {
  const activeItems = SITE_NAVIGATION_ITEMS.filter(
    (item) => item.key === activePage && !item.placeholder,
  );

  if (activeItems.length !== 1) {
    throw new Error(
      `Expected exactly one active header page for "${activePage}", found ${activeItems.length}.`,
    );
  }

  const navigationItemsHtml = SITE_NAVIGATION_ITEMS.map((item) =>
    createNavigationItemHtml(item, activePage),
  ).join("\n");

  return `<header class="site-header">
      <div class="container site-header__inner">
        <a class="site-logo" href="/" aria-label="Biome Aura home">
          <img
            class="site-logo__image"
            src="/src/assets/images/logo1.png"
            alt="Biome Aura"
            width="936"
            height="1024"
          />
        </a>

        <nav
          id="primary-navigation"
          class="site-navigation"
          aria-label="Primary navigation"
        >
          <ul class="site-navigation__list">
${navigationItemsHtml}
          </ul>
        </nav>

        <div class="site-header__actions">
          <button
            class="site-menu-toggle"
            type="button"
            aria-label="Open menu"
            aria-expanded="false"
            aria-controls="primary-navigation"
          >
            <svg
              class="site-menu-toggle__icon"
              viewBox="0 0 24 24"
              aria-hidden="true"
              focusable="false"
            >
              <path
                class="site-menu-toggle__line site-menu-toggle__line--top"
                d="M3 6h18"
              ></path>
              <path
                class="site-menu-toggle__line site-menu-toggle__line--middle"
                d="M3 12h18"
              ></path>
              <path
                class="site-menu-toggle__line site-menu-toggle__line--bottom"
                d="M3 18h18"
              ></path>
            </svg>
          </button>
        </div>
      </div>
    </header>`;
};
