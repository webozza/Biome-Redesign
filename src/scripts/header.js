const MOBILE_HEADER_QUERY = "(max-width: 67.5rem)";

export const initHeader = () => {
  const header = document.querySelector(".site-header");
  const navigation = document.querySelector("#primary-navigation");
  const menuToggle = document.querySelector(".site-menu-toggle");

  if (!header || !navigation || !menuToggle) {
    return;
  }

  document.documentElement.classList.add("js");

  const mobileHeader = window.matchMedia(MOBILE_HEADER_QUERY);

  document.addEventListener("click", (event) => {
    const placeholderLink = event.target.closest("a[data-placeholder-link]");

    if (placeholderLink) {
      event.preventDefault();
    }
  });

  const setMenuState = (isOpen, returnFocus = false) => {
    navigation.classList.toggle("is-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");

    if (returnFocus) {
      menuToggle.focus();
    }
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    setMenuState(!isOpen);
  });

  navigation.addEventListener("click", (event) => {
    const link = event.target.closest("a");

    if (!link) {
      return;
    }

    if (mobileHeader.matches) {
      setMenuState(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";

    if (event.key === "Escape" && isOpen) {
      setMenuState(false, true);
    }
  });

  mobileHeader.addEventListener("change", () => {
    setMenuState(false);
  });
};
