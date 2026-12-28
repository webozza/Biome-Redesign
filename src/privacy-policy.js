import { loadWebsiteContent } from "./scripts/website-content.js";
import "./styles/reset.css";
import "./styles/variables.css";
import "./styles/base.css";
import "./styles/layout.css";
import "./styles/components.css";
import "./styles/responsive.css";
import "./styles/privacy-policy.css";

import { initHeader } from "./scripts/header.js";

await loadWebsiteContent();

initHeader();

const siteHeader = document.querySelector(".site-header");
const privacyToc = document.querySelector(".privacy-toc");
const phoneTocMedia = window.matchMedia("(max-width: 47.5rem)");
const tocLinks = Array.from(
  document.querySelectorAll(".privacy-toc__link[href^='#']"),
);
const sections = Array.from(document.querySelectorAll(".privacy-section[id]"));
const PHONE_TOC_ACTIVATION_GAP = 24;
const ACTIVATION_TOLERANCE = 1;
let updateFrame;

const getHashId = (hash) => {
  if (!hash || hash === "#") {
    return "";
  }

  try {
    return decodeURIComponent(hash.slice(1));
  } catch {
    return "";
  }
};

const setActiveSection = (sectionId) => {
  tocLinks.forEach((link) => {
    const isActive = getHashId(link.hash) === sectionId;

    if (isActive) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
};

const getActivationLine = () => {
  const headerHeight = siteHeader?.getBoundingClientRect().height ?? 0;
  const sectionScrollMargin = Number.parseFloat(
    window.getComputedStyle(sections[0]).scrollMarginTop,
  );
  const defaultActivationLine = Number.isFinite(sectionScrollMargin)
    ? Math.max(headerHeight + 48, sectionScrollMargin + ACTIVATION_TOLERANCE)
    : headerHeight + 48;

  if (!phoneTocMedia.matches || !privacyToc) {
    return defaultActivationLine;
  }

  const tocStyles = window.getComputedStyle(privacyToc);
  const stickyTop = Number.parseFloat(tocStyles.top);
  const tocBounds = privacyToc.getBoundingClientRect();
  const isTocSticky =
    tocStyles.position === "sticky" &&
    Number.isFinite(stickyTop) &&
    tocBounds.top <= stickyTop + 1;

  return isTocSticky
    ? Math.max(
        defaultActivationLine,
        tocBounds.bottom + PHONE_TOC_ACTIVATION_GAP,
      )
    : defaultActivationLine;
};

const updateActiveSection = () => {
  updateFrame = undefined;
  siteHeader?.classList.toggle("is-scrolled", window.scrollY > 0);

  if (!sections.length) {
    return;
  }

  const activationLine = getActivationLine();
  let activeSection = sections[0];

  sections.forEach((section) => {
    if (section.getBoundingClientRect().top <= activationLine) {
      activeSection = section;
    }
  });

  const isAtPageEnd =
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 2;

  if (isAtPageEnd) {
    activeSection = sections.at(-1);
  }

  setActiveSection(activeSection.id);
};

const requestActiveSectionUpdate = () => {
  if (updateFrame !== undefined) {
    return;
  }

  updateFrame = window.requestAnimationFrame(updateActiveSection);
};

tocLinks.forEach((link) => {
  link.addEventListener("click", () => {
    const sectionId = getHashId(link.hash);
    const sectionHeading = document.querySelector(
      `#${CSS.escape(sectionId)} .privacy-section__title`,
    );

    setActiveSection(sectionId);

    window.setTimeout(() => {
      if (getHashId(window.location.hash) === sectionId) {
        sectionHeading?.focus({ preventScroll: true });
      }
    });
  });
});

window.addEventListener("scroll", requestActiveSectionUpdate, {
  passive: true,
});
window.addEventListener("resize", requestActiveSectionUpdate);
window.addEventListener("hashchange", requestActiveSectionUpdate);

const initialSectionId = getHashId(window.location.hash);

if (sections.some((section) => section.id === initialSectionId)) {
  setActiveSection(initialSectionId);
} else {
  updateActiveSection();
}

if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    window.removeEventListener("scroll", requestActiveSectionUpdate);
    window.removeEventListener("resize", requestActiveSectionUpdate);
    window.removeEventListener("hashchange", requestActiveSectionUpdate);

    if (updateFrame !== undefined) {
      window.cancelAnimationFrame(updateFrame);
    }
  });
}
